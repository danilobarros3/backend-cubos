import { Injectable, BadRequestException, InternalServerErrorException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { Genre, Movies } from '@prisma/client';
import { UploadService } from '../../upload/upload.service';
import { EmailService } from '../../email/email.service';

export interface ICreateMovieDto {
  title: string;
  popularity: number;
  duration: number;
  releaseDate: Date;
  synopsis: string;
  imageFile?: Express.Multer.File;
  budget: number;
  originalLanguage: string;
  vote: number;
  revenue: number;
  genres: Genre[];
  trailerUrl: string;
}

export interface IUpdateMovieDto {
  title?: string;
  popularity?: number;
  duration?: number;
  releaseDate?: Date;
  synopsis?: string;
  imageFile?: Express.Multer.File;
  budget?: number;
  originalLanguage?: string;
  vote?: number;
  revenue?: number;
  genres?: Genre[];
}

@Injectable()
export class MoviesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uploadService: UploadService,
    private readonly emailService: EmailService,
  ) {}

  async createMovie(movie: ICreateMovieDto, userId: string): Promise<{ message: string; imageUrl?: string }> {
    try {
      const missingFields: string[] = [];
      if (!movie.title) missingFields.push('Título');
      if (movie.popularity === undefined || movie.popularity === null) missingFields.push('Popularidade');
      if (movie.duration === undefined || movie.duration === null) missingFields.push('Duração');
      if (!movie.releaseDate) missingFields.push('Data de lançamento');
      if (!movie.synopsis) missingFields.push('Sinopse');
      if (movie.budget === undefined || movie.budget === null) missingFields.push('Orçamento');
      if (!movie.originalLanguage) missingFields.push('Idioma original');
      if (movie.vote === undefined || movie.vote === null) missingFields.push('Votação');
      if (movie.revenue === undefined || movie.revenue === null) missingFields.push('Receita');
      if (!movie.genres || movie.genres.length === 0) missingFields.push('Gêneros');
      if (missingFields.length > 0) {
        throw new BadRequestException(`Campo obrigatório ausente: ${missingFields.join(', ')}`);
      }

      const uploadResult = await this.uploadService.uploadFile(movie.imageFile);
      const imageUrl = uploadResult.url;

      let genresArray = movie.genres;
      if (typeof movie.genres === 'string') {
        try {
          genresArray = JSON.parse(movie.genres);
        } catch (error) {
          throw new BadRequestException('Formato de gêneros inválido');
        }
      }

      const createdMovie = await this.prisma.movies.create({
        data: {
          title: movie.title,
          popularity: Number(movie.popularity),
          duration: Number(movie.duration),
          releaseDate: new Date(movie.releaseDate),
          synopsis: movie.synopsis,
          imageUrl: imageUrl,
          budget: Number(movie.budget),
          trailerUrl: movie.trailerUrl,
          originalLanguage: movie.originalLanguage,
          vote: Number(movie.vote),
          revenue: Number(movie.revenue),
          genres: genresArray,
          userId: userId,
        },
        include: {
          user: {
            select: {
              email: true,
              name: true,
              id: true,
            },
          },
        },
      });

      const user = createdMovie.user;

      const releaseDate = new Date(movie.releaseDate);
      if (releaseDate > new Date()) {
        const setTime = releaseDate.getTime() - Date.now();
        setTimeout(async () => {
          await this.emailService.sendMovieReleaseNotification(
            user.email,
            movie.title,
            releaseDate,
            imageUrl,
            movie.trailerUrl || '',
            user.name,
          );
        }, setTime);
      }
  
      return { 
        message: 'Filme criado com sucesso!',
        imageUrl: imageUrl
      };

    } catch (error) {
      console.error('Erro ao criar filme:', error);
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new InternalServerErrorException(`Erro ao criar filme: ${error.message}`);
    }
  }

  async getMovies(
    userId: string,
    page: number = 1,
    pageSize: number = 50,
    filters?: {
      genres?: Genre[];
      originalLanguage?: string;
      vote?: number;
      releaseDate?: Date;
      title?: string;
      duration?: number;
      startDate?: Date;
      endDate?: Date;
    }
  ): Promise<{ 
    movies: Movies[];
    total: number;
    totalPages: number;
    currentPage: number;
  }> {
    try {
      const skip = (page - 1) * Number(pageSize);
      const where = {
        userId: userId,
        ...(filters?.title && { title: { contains: filters.title, mode: 'insensitive' as const } }),
        ...(filters?.originalLanguage && { originalLanguage: filters.originalLanguage }),
        ...(filters?.duration !== undefined && { duration: filters.duration }),
        ...(filters?.startDate && filters?.endDate && { 
          releaseDate: { 
            gte: filters.startDate, 
            lte: filters.endDate 
          } 
        }),
        ...(filters?.startDate && !filters?.endDate && { 
          releaseDate: { gte: filters.startDate } 
        }),
        ...(!filters?.startDate && filters?.endDate && { 
          releaseDate: { lte: filters.endDate } 
        }),
        ...(!filters?.startDate && !filters?.endDate && filters?.releaseDate && { 
          releaseDate: filters.releaseDate 
        }),
        ...(filters?.genres && filters.genres.length > 0 && { 
          genres: { hasEvery: filters.genres } 
        }),
      };

      const total = await this.prisma.movies.count({ where });
      const totalPages = Math.ceil(total / Number(pageSize));

      const movies = await this.prisma.movies.findMany({
        skip,
        take: Number(pageSize),
        orderBy: {
          releaseDate: 'desc',
        },
        where,
      });

      return { movies, total, totalPages, currentPage: page };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async getMoviesById(userId: string, id: string): Promise<Movies> {
    const movie = await this.prisma.movies.findUnique({
      where: { id, userId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
    if (!movie) {
      throw new NotFoundException('Filme não encontrado');
    }
    return movie;
  }

  async updateMovie(userId: string, id: string, dto: IUpdateMovieDto): Promise<{ message: string; imageUrl?: string }> {
    const movie = await this.prisma.movies.findUnique({
      where: { id },
    });

    if (!movie) {
      throw new NotFoundException('Filme não encontrado');
    }

    if (movie.userId !== userId) {
      throw new ForbiddenException(
        'Você não tem permissão para editar este filme',
      );
    }

    let imageUrl = movie.imageUrl;

    if (dto.imageFile) {
      const uploadResult = await this.uploadService.uploadFile(dto.imageFile);
      imageUrl = uploadResult.url;
    }

    const { imageFile, ...updateData } = dto;

    if (updateData.genres && typeof updateData.genres === 'string') {
      try {
        updateData.genres = JSON.parse(updateData.genres);
      } catch (error) {
        throw new BadRequestException('Formato de gêneros inválido');
      }
    }

    await this.prisma.movies.update({
      where: { id },
      data: {
        ...updateData,
        imageUrl: imageUrl,
        ...(updateData.releaseDate && { releaseDate: new Date(updateData.releaseDate) }),
      },
    });

    return { 
      message: 'Filme atualizado com sucesso!',
      imageUrl: imageUrl
    };
  }

  async updateImageByMovieId(userId: string, id: string, imageFile: Express.Multer.File): Promise<{ message: string; imageUrl?: string }> {
    try {
    const movie = await this.prisma.movies.findUnique({
      where: { id, userId },
    });
    if (!movie) {
      throw new NotFoundException('Filme não encontrado');
    }
    const uploadResult = await this.uploadService.uploadFile(imageFile);
    const imageUrl = uploadResult.url;
    await this.prisma.movies.update({
      where: { id },
      data: { imageUrl },
    });
    return { message: 'Imagem do filme atualizada com sucesso!', imageUrl };
  } catch (error) {
    throw new InternalServerErrorException(error.message);
  }
}
  async deleteMovie(userId: string, id: string) {
    const movie = await this.prisma.movies.findUnique({
      where: { id },
    });

    if (!movie) {
      throw new NotFoundException('Filme não encontrado');
    }

    await this.prisma.movies.delete({
      where: { id },
    });

    return { message: 'Filme deletado com sucesso!' };
  }
}
