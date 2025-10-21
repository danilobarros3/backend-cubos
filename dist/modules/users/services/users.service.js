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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
const bcrypt = require("bcryptjs");
let UsersService = class UsersService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createUser(user) {
        try {
            const missingFields = [];
            if (!user.email)
                missingFields.push('E-mail');
            if (!user.name)
                missingFields.push('Nome');
            if (!user.password)
                missingFields.push('Senha');
            if (missingFields.length > 0) {
                throw new common_1.BadRequestException(`Campo obrigatório ausente: ${missingFields.join(', ')}`);
            }
            if (user.password.length < 6) {
                throw new common_1.BadRequestException('Senha deve ter pelo menos 6 caracteres');
            }
            const existingUser = await this.prisma.user.findUnique({
                where: { email: user.email },
            });
            if (existingUser) {
                throw new common_1.ConflictException('E-mail já cadastrado');
            }
            const hashedPassword = await bcrypt.hash(user.password, 10);
            await this.prisma.user.create({
                data: {
                    name: user.name,
                    email: user.email,
                    password: hashedPassword,
                },
            });
            return { message: 'Conta criada com sucesso!' };
        }
        catch (error) {
            if (error instanceof common_1.BadRequestException ||
                error instanceof common_1.ConflictException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException('Erro ao criar conta');
        }
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map