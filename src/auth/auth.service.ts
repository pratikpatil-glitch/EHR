import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { SignupDto } from './dto/signup.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { createHash } from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  // Convert original token into SHA-256 hash
  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  // Generate Access Token and Refresh Token
  private async generateTokens(user: {
    id: string;
    email: string;
    role: string;
  }) {
    // Generate short-lived Access Token
    const accessToken = await this.jwtService.signAsync(
      { sub: user.id, email: user.email, role: user.role },
      { secret: process.env.JWT_SECRET, expiresIn: '15m' },
    );

    // Generate long-lived Refresh Token
    const refreshToken = await this.jwtService.signAsync(
      { sub: user.id, email: user.email, type: 'refresh' },
      { secret: process.env.JWT_REFRESH_SECRET, expiresIn: '7d' },
    );

    return { accessToken, refreshToken };
  }

  // SIGNUP
  async signup(data: SignupDto) {
    // Check whether email already exists
    const existingUser = await this.prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    // Hash the password
    const passwordHash = await bcrypt.hash(data.password, 10);

    // Create user in database
    const user = await this.prisma.user.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        passwordHash: passwordHash,
      },
    });

    // Return user details without password
    return {
      message: 'Signup successful',
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
    };
  }

  // LOGIN
  async login(data: LoginDto) {
    // Find user by email
    const user = await this.prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Compare entered password with hashed password
    const isPasswordValid = await bcrypt.compare(
      data.password,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Genrate Both tokens
    const { accessToken, refreshToken } = await this.generateTokens(user);

    // Decode Refresh Token to get expiry timestamp
    const payload = this.jwtService.decode(refreshToken) as {
      exp: number;
    };

    // Hash Refresh Token before database storage
    const tokenHash = this.hashToken(refreshToken);

    // Store Refresh Token hash in PostgreSQL
    await this.prisma.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash,
        expiresAt: new Date(payload.exp * 1000),
      },
    });

    return {
      message: 'Login successful',
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
    };
  }

  async refreshToken(oldRefreshToken: string) {
    try {
      // Verify Refresh Token signature and expiry
      const payload = await this.jwtService.verifyAsync<{
        sub: string;
        type: string;
      }>(oldRefreshToken, { secret: process.env.JWT_REFRESH_SECRET });

      // Ensure this token is a Refresh Token
      if (payload.type !== 'refresh') {
        throw new UnauthorizedException('Invalid refresh token');
      }

      // Hash the received Refresh Token
      const tokenHash = this.hashToken(oldRefreshToken);

      // Find active Refresh Token in database
      const existingToken = await this.prisma.refreshToken.findUnique({
        where: { tokenHash },
      });

      // Reject missing, revoked or expired tokens
      if (
        !existingToken ||
        existingToken.revokedAt ||
        existingToken.expiresAt <= new Date()
      ) {
        throw new UnauthorizedException('Refresh token revoked or invalid');
      }

      // Find user belonging to this Refresh Token
      const user = await this.prisma.user.findUnique({
        where: { id: payload.sub },
      });

      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      // Generate new Access Token and Refresh Token
      const { accessToken, refreshToken } = await this.generateTokens(user);

      // Decode new Refresh Token expiry
      const newPayload = this.jwtService.decode(refreshToken) as {
        exp: number;
      };

      // Hash new Refresh Token
      const newTokenHash = this.hashToken(refreshToken);

      // Atomically revoke old token and store new token
      await this.prisma.$transaction(async (tx) => {
        // Revoke old Refresh Token only if it is still active
        const result = await tx.refreshToken.updateMany({
          where: {
            id: existingToken.id,
            revokedAt: null,
          },
          data: {
            revokedAt: new Date(),
          },
        });

        // Prevent two simultaneous refresh requests
        if (result.count !== 1) {
          throw new UnauthorizedException('Refresh token already used');
        }

        // Store new Refresh Token
        await tx.refreshToken.create({
          data: {
            userId: user.id,
            tokenHash: newTokenHash,
            expiresAt: new Date(newPayload.exp * 1000),
          },
        });
      });

      return {
        message: 'Tokens refreshed successfully',
        accessToken,
        refreshToken,
      };
    } catch (error) {
      // Preserve our authentication errors
      if (error instanceof UnauthorizedException) {
        throw error;
      }

      // Reject invalid signature or expired token
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }

  async logout(accessToken: string, refreshToken: string) {
    const accessPayload = await this.jwtService.verifyAsync<{
      sub: string;
      exp: number;
    }>(accessToken, { secret: process.env.JWT_SECRET });

    // Verify Refresh Token and get expiry
    const refreshPayload = await this.jwtService.verifyAsync<{
      sub: string;
      type: string;
      exp: number;
    }>(refreshToken, { secret: process.env.JWT_REFRESH_SECRET });

    // Check whether the supplied Refresh Token belongs to the same user
    if (
      refreshPayload.type !== 'refresh' ||
      refreshPayload.sub !== accessPayload.sub
    ) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    // Hash Access Token for blacklist
    const accessTokenHash = this.hashToken(accessToken);

    // Hash Refresh Token for revocation
    const refreshTokenHash = this.hashToken(refreshToken);

    // Perform both database operations together
    await this.prisma.$transaction(async (tx) => {
      // Add Access Token to blacklist
      await tx.loggedOutToken.create({
        data: {
          tokenHash: accessTokenHash,
          expiresAt: new Date(accessPayload.exp * 1000),
        },
      });

      // Revoke active Refresh Token
      const result = await tx.refreshToken.updateMany({
        where: { tokenHash: refreshTokenHash, revokedAt: null },
        data: { revokedAt: new Date() },
      });

      // Reject if Refresh Token is missing or already revoked
      if (result.count !== 1) {
        throw new UnauthorizedException(
          'Refresh token already revoked or invalid',
        );
      }
    });

    return {
      message: 'Logout successful',
    };
  }
}
