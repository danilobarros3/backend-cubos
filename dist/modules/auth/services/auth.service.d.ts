import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../../prisma/prisma.service';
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
export declare class AuthService {
    private readonly prisma;
    private readonly jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    login(loginDto: ILoginDto): Promise<ILoginResponse>;
    logout(token: string): Promise<{
        message: string;
    }>;
    validateUser(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        email: string;
    }>;
    resetPassword(email: string, newPassword: string): Promise<{
        message: string;
    }>;
    changePassword(email: string, password: string): Promise<{
        message: string;
    }>;
}
