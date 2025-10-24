import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { UsersController } from './modules/users/controllers/users.controller';
import { UsersService } from './modules/users/services/users.service';
import { AuthModule } from './modules/auth/auth.module';
import { UploadModule } from './modules/upload/upload.module';
import { envConfig } from './config/env';
import { MoviesController } from './modules/movies/controllers/movies.controller';
import { MoviesService } from './modules/movies/services/movies.service';
import { EmailService } from './modules/email/email.service';


@Module({
  imports: [
    ConfigModule.forRoot({
      load: [envConfig],
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    UploadModule,
  ],
  controllers: [UsersController, MoviesController],
  providers: [UsersService, MoviesService, EmailService],
})
export class AppModule {}
