import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';
import * as crypto from 'crypto';

export interface ILoginDto {
  email: string;
  password: string;
}

export interface ILoginResponse {
  access_token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export interface IResetPasswordDto {
  email: string;
  newPassword: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: ILoginDto): Promise<ILoginResponse> {
    const { email, password } = loginDto;

    if (!email || !password) {
      throw new BadRequestException('E-mail e senha são obrigatórios');
    }

    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const payload = { 
      sub: user.id, 
      email: user.email,
      name: user.name 
    };
    
    const access_token = this.jwtService.sign(payload);

    await this.prisma.token.create({
      data: {
        token: access_token,
      },
    });

    return {
      access_token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  }

  async logout(token: string): Promise<{ message: string }> {
    const existingToken = await this.prisma.token.findUnique({
      where: { token },
    });

    if (!existingToken) {
      throw new UnauthorizedException('Token inválido ou já foi removido');
    }

    await this.prisma.token.delete({
      where: { token },
    });

    return { message: 'Logout realizado com sucesso' };
  }

  async validateUser(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return user;
  }

  async resetPassword(email: string, newPassword: string): Promise<{ message: string }> {
    if (!email || !newPassword) {
      throw new BadRequestException('E-mail e nova senha são obrigatórios');
    }

    if (newPassword.length < 6) {
      throw new BadRequestException('A nova senha deve ter pelo menos 6 caracteres');
    }

    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Usuário não encontrado');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await this.prisma.user.update({
      where: { email },
      data: { password: hashedPassword },
    });

    return { message: 'Senha alterada com sucesso' };
  }

  async changePassword(email: string, password: string): Promise<{ message: string }> {
    const hashedPassword = await bcrypt.hash(password, 10);

    await this.prisma.user.update({
      where: { email },
      data: { password: hashedPassword },
    });

    return { message: 'Senha alterada com sucesso' };
  }
}
