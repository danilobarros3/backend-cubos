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
export declare class MoviesService {
    private readonly prisma;
    private readonly uploadService;
    private readonly emailService;
    constructor(prisma: PrismaService, uploadService: UploadService, emailService: EmailService);
    createMovie(movie: ICreateMovieDto, userId: string): Promise<{
        message: string;
        imageUrl?: string;
    }>;
    getMovies(userId: string, page?: number, pageSize?: number, filters?: {
        genres?: Genre[];
        originalLanguage?: string;
        vote?: number;
        releaseDate?: Date;
        title?: string;
        duration?: number;
        startDate?: Date;
        endDate?: Date;
    }): Promise<{
        movies: Movies[];
        total: number;
        totalPages: number;
        currentPage: number;
    }>;
    getMoviesById(userId: string, id: string): Promise<Movies>;
    updateMovie(userId: string, id: string, dto: IUpdateMovieDto): Promise<{
        message: string;
        imageUrl?: string;
    }>;
    updateImageByMovieId(userId: string, id: string, imageFile: Express.Multer.File): Promise<{
        message: string;
        imageUrl?: string;
    }>;
    deleteMovie(userId: string, id: string): Promise<{
        message: string;
    }>;
}
