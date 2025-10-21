"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoviesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let MoviesService = class MoviesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createMovie(movie, userId) {
        try {
            const missingFields = [];
            if (!movie.title)
                missingFields.push('Título');
            if (movie.popularity === undefined || movie.popularity === null)
                missingFields.push('Popularidade');
            if (movie.duration === undefined || movie.duration === null)
                missingFields.push('Duração');
            if (!movie.releaseDate)
                missingFields.push('Data de lançamento');
            if (!movie.synopsis)
                missingFields.push('Sinopse');
            if (!movie.imageUrl)
                missingFields.push('URL da imagem');
            if (movie.budget === undefined || movie.budget === null)
                missingFields.push('Orçamento');
            if (!movie.originalLanguage)
                missingFields.push('Idioma original');
            if (movie.vote === undefined || movie.vote === null)
                missingFields.push('Votação');
            if (movie.revenue === undefined || movie.revenue === null)
                missingFields.push('Receita');
            if (!movie.genres || movie.genres.length === 0)
                missingFields.push('Gêneros');
            if (missingFields.length > 0) {
                throw new common_1.BadRequestException(`Campo obrigatório ausente: ${missingFields.join(', ')}`);
            }
            const releaseDate = typeof movie.releaseDate === 'string'
                ? new Date(movie.releaseDate)
                : movie.releaseDate;
            await this.prisma.movies.create({
                data: {
                    title: movie.title,
                    popularity: Number(movie.popularity),
                    duration: Number(movie.duration),
                    releaseDate: releaseDate,
                    synopsis: movie.synopsis,
                    imageUrl: movie.imageUrl,
                    budget: Number(movie.budget),
                    originalLanguage: movie.originalLanguage,
                    vote: Number(movie.vote),
                    revenue: Number(movie.revenue),
                    genres: movie.genres,
                    userId: userId,
                },
                include: {
                    user: true,
                },
            });
            return { message: 'Filme criado com sucesso!' };
        }
        catch (error) {
            console.error('Erro ao criar filme:', error);
            if (error instanceof common_1.BadRequestException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException(`Erro ao criar filme: ${error.message}`);
        }
    }
    async getMovies(userId, page = 1, pageSize = 50, filters) {
        try {
            const skip = (page - 1) * Number(pageSize);
            const where = {
                userId: userId,
                ...(filters?.title && { title: { contains: filters.title, mode: 'insensitive' } }),
                ...(filters?.originalLanguage && { originalLanguage: filters.originalLanguage }),
                ...(filters?.vote !== undefined && { vote: filters.vote }),
                ...(filters?.releaseDate && { releaseDate: filters.releaseDate }),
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
                    id: 'desc',
                },
                where,
            });
            return { movies, total, totalPages, currentPage: page };
        }
        catch (error) {
            throw new common_1.InternalServerErrorException(error.message);
        }
    }
    async getMoviesById(userId, id) {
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
            throw new common_1.NotFoundException('Filme não encontrado');
        }
        return movie;
    }
    async updateMovie(userId, id, dto) {
        const movie = await this.prisma.movies.findUnique({
            where: { id },
        });
        if (!movie) {
            throw new common_1.NotFoundException('Filme não encontrado');
        }
        if (movie.userId !== userId) {
            throw new common_1.ForbiddenException('Você não tem permissão para editar este filme');
        }
        return this.prisma.movies.update({
            where: { id },
            data: {
                ...dto,
                ...(dto.releaseDate && { releaseDate: new Date(dto.releaseDate) }),
            },
        });
    }
    async deleteMovie(userId, id) {
        const movie = await this.prisma.movies.findUnique({
            where: { id },
        });
        if (!movie) {
            throw new common_1.NotFoundException('Filme não encontrado');
        }
        await this.prisma.movies.delete({
            where: { id },
        });
        return { message: 'Filme deletado com sucesso!' };
    }
};
exports.MoviesService = MoviesService;
exports.MoviesService = MoviesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MoviesService);
//# sourceMappingURL=movies.service.js.map