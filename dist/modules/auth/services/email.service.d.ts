export declare class EmailService {
    private resend;
    private resetCodes;
    constructor();
    generateResetCode(): string;
    sendPasswordResetCode(email: string, userName: string): Promise<string>;
    validateResetCode(email: string, code: string): boolean;
    cleanupExpiredCodes(): void;
}
