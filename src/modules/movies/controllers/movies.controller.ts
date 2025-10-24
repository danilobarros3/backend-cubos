import {
  Controller,
  Post,
  Body,
  Req,
  UseGuards,
  Get,
  Query,
  HttpCode,
  Param,
  Delete,
  Put,
  UseInterceptors,
  UploadedFile,
  Patch,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import {
  ICreateMovieDto,
  IUpdateMovieDto,
  MoviesService,
} from "../services/movies.service";
import { Genre, Movies } from "@prisma/client";
import { JwtAuthGuard } from "../../auth/guards/jwt.guards";

interface RequestWithUser extends Request {
  user: { id: string };
}

@Controller("api/movies")
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Post("createMovie")
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('image'))
  async createMovie(
    @Body() createMovie: Omit<ICreateMovieDto, 'imageFile'>,
    @UploadedFile() imageFile: Express.Multer.File,
    @Req() req: RequestWithUser
  ): Promise<{ message: string; imageUrl?: string }> {
    const movieData: ICreateMovieDto = {
      ...createMovie,
      imageFile,
    };
    return await this.moviesService.createMovie(movieData, req.user.id);
  }

  @Get("getMovies")
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  async getMovies(
    @Req() req: RequestWithUser,
    @Query("page") page?: string,
    @Query("pageSize") pageSize?: string,
    @Query("genre") genre?: string,
    @Query("originalLanguage") originalLanguage?: string,
    @Query("vote") vote?: string,
    @Query("releaseDate") releaseDate?: string,
    @Query("title") title?: string,
    @Query("duration") duration?: string,
    @Query("startDate") startDate?: string,
    @Query("endDate") endDate?: string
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
      duration?: number;
      startDate?: Date;
      endDate?: Date;
    } = {};

    if (genre) {
      filters.genres = [genre as Genre];
    }

    if (originalLanguage) filters.originalLanguage = originalLanguage;
    if (vote) filters.vote = parseFloat(vote);
    if (releaseDate) filters.releaseDate = new Date(releaseDate);
    if (title) filters.title = title;
    if (duration) filters.duration = parseInt(duration, 10);
    if (startDate) filters.startDate = new Date(startDate);
    if (endDate) filters.endDate = new Date(endDate);

    return await this.moviesService.getMovies(
      req.user.id,
      pageNumber,
      pageSizeNumber,
      filters
    );
  }

  @Get("getMoviesById/:id")
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  async getMoviesById(
    @Req() req: RequestWithUser,
    @Param("id") id: string
  ): Promise<Movies> {
    return await this.moviesService.getMoviesById(req.user.id, id);
  }

  @Delete("deleteMovie/:id")
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  async deleteMovie(
    @Req() req: RequestWithUser,
    @Param("id") id: string
  ): Promise<{ message: string }> {
    return await this.moviesService.deleteMovie(req.user.id, id);
  }

  @Put("updateMovie/:id")
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('image'))
  async updateMovie(
    @Req() req: RequestWithUser,
    @Param("id") id: string,
    @Body() updateMovie: Omit<IUpdateMovieDto, 'imageFile'>,
    @UploadedFile() imageFile?: Express.Multer.File
  ): Promise<{ message: string; imageUrl?: string }> {
    const movieData: IUpdateMovieDto = {
      ...updateMovie,
      ...(imageFile && { imageFile }),
    };
    return await this.moviesService.updateMovie(req.user.id, id, movieData);
  }

  @Patch("updateImageByMovieId/:id")
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('image'))
  async updateImageByMovieId(
    @Req() req: RequestWithUser,
    @Param("id") id: string,
    @UploadedFile() imageFile: Express.Multer.File
  ): Promise<{ message: string; imageUrl?: string }> {
    return await this.moviesService.updateImageByMovieId(req.user.id, id, imageFile);
  }
}
