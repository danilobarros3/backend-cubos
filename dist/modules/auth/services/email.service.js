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
let EmailService = class EmailService {
    constructor() {
        this.resend = new resend_1.Resend(process.env.RESEND_API_KEY);
    }
    async sendPasswordResetEmail(email, newPassword, userName) {
        try {
            await this.resend.emails.send({
                from: 'noreply@cubos.com',
                to: [email],
                subject: 'Nova Senha - Cubos',
                html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #333; text-align: center;">Nova Senha Gerada</h2>
            <p>Olá ${userName},</p>
            <p>Uma nova senha foi gerada para sua conta:</p>
            <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <strong style="font-size: 18px; color: #333;">${newPassword}</strong>
            </div>
            <p><strong>Importante:</strong> Por segurança, recomendamos que você altere esta senha assim que fizer login.</p>
            <p>Se você não solicitou esta alteração, entre em contato conosco imediatamente.</p>
            <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
            <p style="color: #666; font-size: 12px; text-align: center;">
              Esta é uma mensagem automática, por favor não responda este email.
            </p>
          </div>
        `,
            });
        }
        catch (error) {
            console.error('Erro ao enviar email:', error);
            throw new Error('Falha ao enviar email com nova senha');
        }
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], EmailService);
//# sourceMappingURL=email.service.js.map