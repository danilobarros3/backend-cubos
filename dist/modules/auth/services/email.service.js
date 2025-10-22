"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
const common_1 = require("@nestjs/common");
const resend_1 = require("resend");
const email_templates_1 = require("../../../templates/email-templates");
let EmailService = class EmailService {
    constructor() {
        this.resetCodes = new Map();
        this.resend = new resend_1.Resend(process.env.RESEND_API_KEY);
    }
    generateResetCode() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }
    async sendPasswordResetCode(email, userName) {
        try {
            const resetCode = this.generateResetCode();
            const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
            this.resetCodes.set(email, {
                code: resetCode,
                expiresAt,
                email
            });
            const currentTime = new Date().toLocaleString('pt-BR', {
                timeZone: 'America/Sao_Paulo',
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });
            const emailHtml = (0, email_templates_1.emailResetPasswordCreated)(userName, resetCode, currentTime, 'Cubos');
            await this.resend.emails.send({
                from: 'noreply@cubos.com',
                to: [email],
                subject: 'Código de Recuperação de Senha - Cubos',
                html: emailHtml,
            });
            console.log(`Email de reset enviado para: ${email}`);
            return resetCode;
        }
        catch (error) {
            console.error('Erro ao enviar email de reset:', error);
            throw new Error('Falha ao enviar email com código de recuperação');
        }
    }
    validateResetCode(email, code) {
        const storedData = this.resetCodes.get(email);
        if (!storedData) {
            return false;
        }
        if (storedData.code !== code) {
            return false;
        }
        if (new Date() > storedData.expiresAt) {
            this.resetCodes.delete(email);
            return false;
        }
        this.resetCodes.delete(email);
        return true;
    }
    cleanupExpiredCodes() {
        const now = new Date();
        for (const [email, data] of this.resetCodes.entries()) {
            if (now > data.expiresAt) {
                this.resetCodes.delete(email);
            }
        }
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], EmailService);
//# sourceMappingURL=email.service.js.map