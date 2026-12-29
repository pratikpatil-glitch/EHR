import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../../prisma.service.js';
import { createHash } from 'crypto';
import { throwError } from 'rxjs';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService,
    private prisma: PrismaService,
  ) {
    super({
      // Extract JWT from Authorization: Bearer token
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),

      // Reject expired tokens
      ignoreExpiration: false,

      // Secret key used to verify JWT
      secretOrKey: config.getOrThrow<string>('JWT_SECRET'),

      // get complete request object in validate method
      passReqToCallback: true,
    });
  }

  // Runs after successful token verification
  async validate(req: Request, payload: any) {
    // console.log('reuest token ----> ', req);
    const token = ExtractJwt.fromAuthHeaderAsBearerToken()(req);

    if (!token) {
      throw new UnauthorizedException('Token not found');
    }

    const tokenHash = createHash('sha256').update(token).digest('hex');

    // Check Token is in blacklist?
    const revokedToken = await this.prisma.loggedOutToken.findUnique({
      where: { tokenHash },
    });

    if (revokedToken) {
      throw new UnauthorizedException('Token has been revoked');
    }

    return {
      userId: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  }
}
