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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoviesController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const movies_service_1 = require("../services/movies.service");
const jwt_guards_1 = require("../../auth/guards/jwt.guards");
let MoviesController = class MoviesController {
    constructor(moviesService) {
        this.moviesService = moviesService;
    }
    async createMovie(createMovie, imageFile, req) {
        const movieData = {
            ...createMovie,
            imageFile,
        };
        return await this.moviesService.createMovie(movieData, req.user.id);
    }
    async getMovies(req, page, pageSize, genre, originalLanguage, vote, releaseDate, title, duration, startDate, endDate) {
        const pageNumber = page ? parseInt(page, 10) : 1;
        const pageSizeNumber = pageSize ? parseInt(pageSize, 10) : 50;
        const filters = {};
        if (genre) {
            filters.genres = [genre];
        }
        if (originalLanguage)
            filters.originalLanguage = originalLanguage;
        if (vote)
            filters.vote = parseFloat(vote);
        if (releaseDate)
            filters.releaseDate = new Date(releaseDate);
        if (title)
            filters.title = title;
        if (duration)
            filters.duration = parseInt(duration, 10);
        if (startDate)
            filters.startDate = new Date(startDate);
        if (endDate)
            filters.endDate = new Date(endDate);
        return await this.moviesService.getMovies(req.user.id, pageNumber, pageSizeNumber, filters);
    }
    async getMoviesById(req, id) {
        return await this.moviesService.getMoviesById(req.user.id, id);
    }
    async deleteMovie(req, id) {
        return await this.moviesService.deleteMovie(req.user.id, id);
    }
    async updateMovie(req, id, updateMovie, imageFile) {
        const movieData = {
            ...updateMovie,
            ...(imageFile && { imageFile }),
        };
        return await this.moviesService.updateMovie(req.user.id, id, movieData);
    }
    async updateImageByMovieId(req, id, imageFile) {
        return await this.moviesService.updateImageByMovieId(req.user.id, id, imageFile);
    }
};
exports.MoviesController = MoviesController;
__decorate([
    (0, common_1.Post)("createMovie"),
    (0, common_1.UseGuards)(jwt_guards_1.JwtAuthGuard),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image')),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_b = typeof Express !== "undefined" && (_a = Express.Multer) !== void 0 && _a.File) === "function" ? _b : Object, Object]),
    __metadata("design:returntype", Promise)
], MoviesController.prototype, "createMovie", null);
__decorate([
    (0, common_1.Get)("getMovies"),
    (0, common_1.HttpCode)(200),
    (0, common_1.UseGuards)(jwt_guards_1.JwtAuthGuard),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)("page")),
    __param(2, (0, common_1.Query)("pageSize")),
    __param(3, (0, common_1.Query)("genre")),
    __param(4, (0, common_1.Query)("originalLanguage")),
    __param(5, (0, common_1.Query)("vote")),
    __param(6, (0, common_1.Query)("releaseDate")),
    __param(7, (0, common_1.Query)("title")),
    __param(8, (0, common_1.Query)("duration")),
    __param(9, (0, common_1.Query)("startDate")),
    __param(10, (0, common_1.Query)("endDate")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, String, String, String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], MoviesController.prototype, "getMovies", null);
__decorate([
    (0, common_1.Get)("getMoviesById/:id"),
    (0, common_1.HttpCode)(200),
    (0, common_1.UseGuards)(jwt_guards_1.JwtAuthGuard),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], MoviesController.prototype, "getMoviesById", null);
__decorate([
    (0, common_1.Delete)("deleteMovie/:id"),
    (0, common_1.HttpCode)(200),
    (0, common_1.UseGuards)(jwt_guards_1.JwtAuthGuard),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], MoviesController.prototype, "deleteMovie", null);
__decorate([
    (0, common_1.Put)("updateMovie/:id"),
    (0, common_1.HttpCode)(200),
    (0, common_1.UseGuards)(jwt_guards_1.JwtAuthGuard),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image')),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)("id")),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object, typeof (_d = typeof Express !== "undefined" && (_c = Express.Multer) !== void 0 && _c.File) === "function" ? _d : Object]),
    __metadata("design:returntype", Promise)
], MoviesController.prototype, "updateMovie", null);
__decorate([
    (0, common_1.Patch)("updateImageByMovieId/:id"),
    (0, common_1.HttpCode)(200),
    (0, common_1.UseGuards)(jwt_guards_1.JwtAuthGuard),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image')),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)("id")),
    __param(2, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, typeof (_f = typeof Express !== "undefined" && (_e = Express.Multer) !== void 0 && _e.File) === "function" ? _f : Object]),
    __metadata("design:returntype", Promise)
], MoviesController.prototype, "updateImageByMovieId", null);
exports.MoviesController = MoviesController = __decorate([
    (0, common_1.Controller)("api/movies"),
    __metadata("design:paramtypes", [movies_service_1.MoviesService])
], MoviesController);
//# sourceMappingURL=movies.controller.js.map