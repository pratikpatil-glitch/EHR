import { IsNotEmpty, IsString } from 'class-validator';

export class RefreshTokenDto {
  // Refresh Token received from the client
  @IsString()
  @IsNotEmpty()
  refreshToken: string;
}
