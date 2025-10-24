import { ICreateMovieDto, IUpdateMovieDto, MoviesService } from "../services/movies.service";
import { Movies } from "@prisma/client";
interface RequestWithUser extends Request {
    user: {
        id: string;
    };
}
export declare class MoviesController {
    private readonly moviesService;
    constructor(moviesService: MoviesService);
    createMovie(createMovie: Omit<ICreateMovieDto, 'imageFile'>, imageFile: Express.Multer.File, req: RequestWithUser): Promise<{
        message: string;
        imageUrl?: string;
    }>;
    getMovies(req: RequestWithUser, page?: string, pageSize?: string, genre?: string, originalLanguage?: string, vote?: string, releaseDate?: string, title?: string, duration?: string, startDate?: string, endDate?: string): Promise<{
        movies: Movies[];
        total: number;
        totalPages: number;
        currentPage: number;
    }>;
    getMoviesById(req: RequestWithUser, id: string): Promise<Movies>;
    deleteMovie(req: RequestWithUser, id: string): Promise<{
        message: string;
    }>;
    updateMovie(req: RequestWithUser, id: string, updateMovie: Omit<IUpdateMovieDto, 'imageFile'>, imageFile?: Express.Multer.File): Promise<{
        message: string;
        imageUrl?: string;
    }>;
    updateImageByMovieId(req: RequestWithUser, id: string, imageFile: Express.Multer.File): Promise<{
        message: string;
        imageUrl?: string;
    }>;
}
export {};
