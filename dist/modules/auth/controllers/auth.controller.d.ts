import { AuthService, ILoginDto, ILoginResponse, IResetPasswordDto } from '../services/auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: ILoginDto): Promise<ILoginResponse>;
    logout(authorization: string): Promise<{
        message: string;
    }>;
    resetPassword(resetPasswordDto: IResetPasswordDto): Promise<{
        message: string;
    }>;
}
