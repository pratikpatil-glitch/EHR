import {
  Body,
  Controller,
  Headers,
  HttpCode,
  HttpStatus,
  Post,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiOkResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { LoginDto } from './dto/login.dto.js';
import { SignupDto } from './dto/signup.dto.js';
import { AuthService } from './auth.service.js';

import { SignupResponseDto } from './dto/response/signup-response.dto.js';
import { LoginResponseDto } from './dto/response/login-response.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { Throttle } from '@nestjs/throttler';
import { LogoutDto } from './dto/logout.dto.js';
import { RefreshTokenDto } from './dto/refresh-token.dto.js';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('signup')
  @ApiOperation({ summary: 'Register a new patient' })
  @ApiResponse({
    status: 201,
    description: 'Signup successful',
    type: SignupResponseDto,
  })
  @ApiResponse({ status: 409, description: 'Email already registered' })
  signup(@Body() data: SignupDto) {
    return this.authService.signup(data);
  }

  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('login')
  @ApiOperation({ summary: 'Login user and get access token' })
  @ApiResponse({
    status: 200,
    description: 'Login successful',
    type: LoginResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'Invalid email or password',
  })
  login(@Body() data: LoginDto) {
    return this.authService.login(data);
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Generate new Access and Refresh Tokens',
  })
  @ApiOkResponse({
    description: 'Tokens refreshed successfully',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid, expired or revoked Refresh Token',
  })
  refreshToken(@Body() data: RefreshTokenDto) {
    // Pass old Refresh Token to AuthService
    return this.authService.refreshToken(data.refreshToken);
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Logout user' })
  @ApiOperation({
    summary: 'Logout and revoke Access and Refresh Tokens',
  })
  @ApiOkResponse({
    description: 'Logout successful',
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid or revoked token',
  })
  logout(
    @Headers('authorization') authorization: string,
    @Body() data: LogoutDto,
  ) {
    // take authorization value from Headers
    const accessToken = authorization?.replace(/^Bearer\s+/i, ''); // avoid Bearer prefix and take JWT token

    if (!accessToken) {
      throw new UnauthorizedException('Token not found');
    }

    return this.authService.logout(accessToken, data.refreshToken);
  }
}
