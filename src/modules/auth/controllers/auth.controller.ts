import { Controller, Post, Body, UseGuards, Get, Request, Headers, UnauthorizedException } from '@nestjs/common';
import { AuthService, ILoginDto, ILoginResponse, IResetPasswordDto } from '../services/auth.service';
import { JwtAuthGuard } from '../guards/jwt.guards';

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() loginDto: ILoginDto): Promise<ILoginResponse> {
    return this.authService.login(loginDto);
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  async logout(@Headers('authorization') authorization: string): Promise<{ message: string }> {
    const token = authorization?.replace('Bearer ', '');
    
    if (!token) {
      throw new UnauthorizedException('Token não fornecido');
    }

    return this.authService.logout(token);
  }

  @Post('resetPassword')
  async resetPassword(@Body() resetPasswordDto: IResetPasswordDto): Promise<{ message: string }> {
    return this.authService.resetPassword(resetPasswordDto.email, resetPasswordDto.newPassword);
  }
}
