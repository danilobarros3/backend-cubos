"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_module_1 = require("./prisma/prisma.module");
const users_controller_1 = require("./modules/users/controllers/users.controller");
const users_service_1 = require("./modules/users/services/users.service");
const auth_module_1 = require("./modules/auth/auth.module");
const upload_module_1 = require("./modules/upload/upload.module");
const env_1 = require("./config/env");
const movies_controller_1 = require("./modules/movies/controllers/movies.controller");
const movies_service_1 = require("./modules/movies/services/movies.service");
const email_service_1 = require("./modules/email/email.service");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                load: [env_1.envConfig],
                isGlobal: true,
            }),
            prisma_module_1.PrismaModule,
            auth_module_1.AuthModule,
            upload_module_1.UploadModule,
        ],
        controllers: [users_controller_1.UsersController, movies_controller_1.MoviesController],
        providers: [users_service_1.UsersService, movies_service_1.MoviesService, email_service_1.EmailService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map