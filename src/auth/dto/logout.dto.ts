import { IsNotEmpty, IsString } from 'class-validator';

export class LogoutDto {
  // Refresh Token received from the client
  @IsString()
  @IsNotEmpty()
  refreshToken: string;
}
