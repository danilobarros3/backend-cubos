"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailResetPasswordCreated = emailResetPasswordCreated;
function emailResetPasswordCreated(userName = '', token = '', time = '', companyName = 'Cubos') {
    return `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <title>Recuperação de senha</title>
    </head>
    <body style="font-family: Arial, sans-serif; background-color: #f8f9fa; padding: 20px; margin: 0;">
      <div style="max-width: 600px; margin: 0 auto; padding: 20px;text-align: center;">
        <img
          src='https://cubos.io/#inicio'
          alt="company logo"
          style="max-width: 150px"
        />
      </div>
      <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; padding: 20px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
        <p style="font-size: 16px; color: #333;">Olá ${userName}, tudo bem?</p>
        <p style="font-size: 16px; color: #333;">Às ${time}, foi solicitado uma recuperação de senha através do <strong>${companyName}</strong>.</p>
        <p style="font-size: 16px; color: #333;">Segue abaixo <strong>a nova senha de acesso</strong>:</p>
        <p style="font-size: 32px; font-weight: bold; text-align: center; letter-spacing: 5px; color: #333;">${token}</p>
        <p style="font-size: 16px; color: #333;">É importante que você altere sua senha no meu perfil assim que possível por questões de segurança.</p>
      </div>
    </body>
    </html>
  `;
}
//# sourceMappingURL=email-templates.js.map