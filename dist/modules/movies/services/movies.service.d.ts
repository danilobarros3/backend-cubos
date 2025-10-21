import { PrismaService } from '../../../prisma/prisma.service';
import { Genre, Movies } from '@prisma/client';
export interface ICreateMovieDto {
    title: string;
    popularity: number;
    duration: number;
    releaseDate: Date;
    synopsis: string;
    imageUrl: string;
    budget: number;
    originalLanguage: string;
    vote: number;
    revenue: number;
    genres: Genre[];
}
export declare class MoviesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    createMovie(movie: ICreateMovieDto, userId: string): Promise<{
        message: string;
    }>;
    getMovies(userId: string, page?: number, pageSize?: number, filters?: {
        genres?: Genre[];
        originalLanguage?: string;
        vote?: number;
        releaseDate?: Date;
        title?: string;
    }): Promise<{
        movies: Movies[];
        total: number;
        totalPages: number;
        currentPage: number;
    }>;
}
