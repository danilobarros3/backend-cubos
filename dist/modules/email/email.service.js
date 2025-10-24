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
const config_1 = require("@nestjs/config");
let EmailService = class EmailService {
    constructor(configService) {
        this.configService = configService;
        this.resend = new resend_1.Resend(this.configService.get("RESEND_API_KEY"));
    }
    async sendMovieReleaseNotification(userEmail, movieTitle, releaseDate, imageUrl, trailerUrl, userName) {
        try {
            console.log("📧 EMAIL SERVICE - Enviando lembrete de estreia...");
            console.log("Para:", userEmail);
            console.log("Assunto:", `🎬 Lembrete: ${movieTitle} estreia hoje!`);
            console.log("API Key configurada:", !!this.configService.get("RESEND_API_KEY"));
            const response = await this.resend.emails.send({
                from: "onboarding@resend.dev",
                to: [userEmail],
                subject: `🎬 Lembrete: ${movieTitle} estreia hoje!`,
                html: `
          <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <title>Novo lançamento de filme</title>
    </head>
    <body style="font-family: Arial, sans-serif; background-color: #f8f9fa; padding: 20px; margin: 0;">
      <div style="max-width: 600px; margin: 0 auto; padding: 20px;text-align: center;">
        <img
          src='https://cubos-tecnologia-test-s3.s3.amazonaws.com/movies/1761321072411-glg70v.png'
          alt="Cubos Tecnologia"
          style="max-width: 150px"
        />
      </div>
      <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; padding: 20px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
        <p style="font-size: 16px; color: #333;">Olá ${userName},</p>
          <p style="font-size: 16px; color: #333;">Hoje é o grande dia! O filme <strong>"${movieTitle}"</strong> está sendo lançado hoje!</p>
          <p style="font-size: 14px; color: #666;">Data de estreia: ${releaseDate.toLocaleDateString("pt-BR")}</p>
          <p style="font-size: 14px; color: #666;">Não perca a oportunidade de assistir logo nos primeiros dias para evitar spoilers!</p>
        <img src="${imageUrl}" alt="${movieTitle}" style="max-width: 100%; height: auto; margin-bottom: 20px;" />
        <p style="font-size: 16px; color: #333;">Clique <a href="${trailerUrl}">aqui</a> para assistir ao trailer do filme.</p>
      </div>
    </body>
    </html>
        `,
            });
            console.log("✅ EMAIL SERVICE - Resposta do Resend:", response);
            return response;
        }
        catch (error) {
            console.error("❌ EMAIL SERVICE - Erro:", error);
            throw new Error(`Erro ao enviar email: ${error.message}`);
        }
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], EmailService);
//# sourceMappingURL=email.service.js.map