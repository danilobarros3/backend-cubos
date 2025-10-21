export declare class EmailService {
    private resend;
    constructor();
    sendPasswordResetEmail(email: string, newPassword: string, userName: string): Promise<void>;
}
