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
const upload_service_1 = require("../../upload/upload.service");
const email_service_1 = require("../../email/email.service");
let MoviesService = class MoviesService {
    constructor(prisma, uploadService, emailService) {
        this.prisma = prisma;
        this.uploadService = uploadService;
        this.emailService = emailService;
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
            const uploadResult = await this.uploadService.uploadFile(movie.imageFile);
            const imageUrl = uploadResult.url;
            let genresArray = movie.genres;
            if (typeof movie.genres === 'string') {
                try {
                    genresArray = JSON.parse(movie.genres);
                }
                catch (error) {
                    throw new common_1.BadRequestException('Formato de gêneros inválido');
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
                    await this.emailService.sendMovieReleaseNotification(user.email, movie.title, releaseDate, imageUrl, movie.trailerUrl || '', user.name);
                }, setTime);
            }
            return {
                message: 'Filme criado com sucesso!',
                imageUrl: imageUrl
            };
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
        let imageUrl = movie.imageUrl;
        if (dto.imageFile) {
            const uploadResult = await this.uploadService.uploadFile(dto.imageFile);
            imageUrl = uploadResult.url;
        }
        const { imageFile, ...updateData } = dto;
        if (updateData.genres && typeof updateData.genres === 'string') {
            try {
                updateData.genres = JSON.parse(updateData.genres);
            }
            catch (error) {
                throw new common_1.BadRequestException('Formato de gêneros inválido');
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
    async updateImageByMovieId(userId, id, imageFile) {
        try {
            const movie = await this.prisma.movies.findUnique({
                where: { id, userId },
            });
            if (!movie) {
                throw new common_1.NotFoundException('Filme não encontrado');
            }
            const uploadResult = await this.uploadService.uploadFile(imageFile);
            const imageUrl = uploadResult.url;
            await this.prisma.movies.update({
                where: { id },
                data: { imageUrl },
            });
            return { message: 'Imagem do filme atualizada com sucesso!', imageUrl };
        }
        catch (error) {
            throw new common_1.InternalServerErrorException(error.message);
        }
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
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        upload_service_1.UploadService,
        email_service_1.EmailService])
], MoviesService);
//# sourceMappingURL=movies.service.js.map