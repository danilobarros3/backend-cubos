import { ICreateMovieDto, MoviesService } from '../services/movies.service';
import { Movies } from '@prisma/client';
interface RequestWithUser extends Request {
    user: {
        id: string;
    };
}
export declare class MoviesController {
    private readonly moviesService;
    constructor(moviesService: MoviesService);
    createMovie(createMovie: ICreateMovieDto, req: RequestWithUser): Promise<{
        message: string;
    }>;
    getMovies(req: RequestWithUser, page?: string, pageSize?: string, genre?: string, originalLanguage?: string, vote?: string, releaseDate?: string, title?: string): Promise<{
        movies: Movies[];
        total: number;
        totalPages: number;
        currentPage: number;
    }>;
}
export {};
