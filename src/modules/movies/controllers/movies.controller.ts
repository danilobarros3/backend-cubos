import { Controller, Post, Body, Req, UseGuards, Get, Query, HttpCode, BadRequestException } from '@nestjs/common';
import { ICreateMovieDto, MoviesService } from '../services/movies.service';
import { Genre, Movies } from '@prisma/client';
import { JwtAuthGuard } from '../../auth/guards/jwt.guards';

interface RequestWithUser extends Request {
  user: { id: string };
}

@Controller('api/movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Post('createMovie')
  @UseGuards(JwtAuthGuard)
  async createMovie(@Body() createMovie: ICreateMovieDto, @Req() req: RequestWithUser): Promise<{ message: string }> {
    return await this.moviesService.createMovie(createMovie, req.user.id);
  }

  @Get('getMovies')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  async getMovies(
    @Req() req: RequestWithUser,
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('genre') genre?: string,
    @Query('originalLanguage') originalLanguage?: string,
    @Query('vote') vote?: string,
    @Query('releaseDate') releaseDate?: string,
    @Query('title') title?: string,
  ): Promise<{ 
    movies: Movies[];
    total: number;
    totalPages: number;
    currentPage: number;
  }> {
    const pageNumber = page ? parseInt(page, 10) : 1;
    const pageSizeNumber = pageSize ? parseInt(pageSize, 10) : 50;
    
    const filters: {
      genres?: Genre[];
      originalLanguage?: string;
      vote?: number;
      releaseDate?: Date;
      title?: string;
    } = {};

    if (genre) {
      filters.genres = [genre as Genre];
    }
    
    if (originalLanguage) filters.originalLanguage = originalLanguage;
    if (vote) filters.vote = parseFloat(vote);
    if (releaseDate) filters.releaseDate = new Date(releaseDate);
    if (title) filters.title = title;

    return await this.moviesService.getMovies(req.user.id, pageNumber, pageSizeNumber, filters);
  }
}
