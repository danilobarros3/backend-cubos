import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { UsersController } from './modules/users/controllers/users.controller';
import { UsersService } from './modules/users/services/users.service';
import { AuthModule } from './modules/auth/auth.module';
import { MoviesController } from './modules/movies/controllers/movies.controller';
import { MoviesService } from './modules/movies/services/movies.service';


@Module({
  imports: [
    PrismaModule,
    AuthModule,
  ],
  controllers: [UsersController, MoviesController],
  providers: [UsersService, MoviesService],
})
export class AppModule {}
