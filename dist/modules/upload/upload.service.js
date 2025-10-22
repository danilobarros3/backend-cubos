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
exports.UploadService = void 0;
const common_1 = require("@nestjs/common");
const s3_service_1 = require("./s3.service");
let UploadService = class UploadService {
    constructor(s3Service) {
        this.s3Service = s3Service;
    }
    async uploadFile(file) {
        try {
            this.validateFileType(file);
            const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}`;
            const fileExtension = file.originalname.split('.').pop();
            const key = `movies/${fileName}.${fileExtension}`;
            const url = await this.s3Service.upload(file.buffer, key);
            return { url };
        }
        catch (error) {
            console.error('Erro no upload:', error);
            throw new common_1.BadRequestException('Erro ao fazer upload do arquivo');
        }
    }
    validateFileType(file) {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
        if (!allowedTypes.includes(file.mimetype)) {
            throw new common_1.BadRequestException('Tipo de arquivo não permitido');
        }
    }
};
exports.UploadService = UploadService;
exports.UploadService = UploadService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [s3_service_1.S3Service])
], UploadService);
//# sourceMappingURL=upload.service.js.map