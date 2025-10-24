import { Injectable } from "@nestjs/common";
import { Resend } from "resend";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class EmailService {
  private resend: Resend;

  constructor(private configService: ConfigService) {
    this.resend = new Resend(this.configService.get<string>("RESEND_API_KEY"));
  }

  async sendMovieReleaseNotification(
    userEmail: string,
    movieTitle: string,
    releaseDate: Date,
    imageUrl: string,
    trailerUrl: string,
    userName: string
  ) {
    try {
      console.log("📧 EMAIL SERVICE - Enviando lembrete de estreia...");
      console.log("Para:", userEmail);
      console.log("Assunto:", `🎬 Lembrete: ${movieTitle} estreia hoje!`);
      console.log(
        "API Key configurada:",
        !!this.configService.get<string>("RESEND_API_KEY")
      );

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
          <p style="font-size: 14px; color: #666;">Data de estreia: ${releaseDate.toLocaleDateString(
          "pt-BR"
          )}</p>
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
    } catch (error) {
      console.error("❌ EMAIL SERVICE - Erro:", error);
      throw new Error(`Erro ao enviar email: ${error.message}`);
    }
  }
}
