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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoviesController = void 0;
const common_1 = require("@nestjs/common");
const movies_service_1 = require("../services/movies.service");
const jwt_guards_1 = require("../../auth/guards/jwt.guards");
let MoviesController = class MoviesController {
    constructor(moviesService) {
        this.moviesService = moviesService;
    }
    async createMovie(createMovie, req) {
        return await this.moviesService.createMovie(createMovie, req.user.id);
    }
    async getMovies(req, page, pageSize, genre, originalLanguage, vote, releaseDate, title) {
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
        return await this.moviesService.getMovies(req.user.id, pageNumber, pageSizeNumber, filters);
    }
};
exports.MoviesController = MoviesController;
__decorate([
    (0, common_1.Post)('createMovie'),
    (0, common_1.UseGuards)(jwt_guards_1.JwtAuthGuard),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], MoviesController.prototype, "createMovie", null);
__decorate([
    (0, common_1.Get)('getMovies'),
    (0, common_1.HttpCode)(200),
    (0, common_1.UseGuards)(jwt_guards_1.JwtAuthGuard),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('pageSize')),
    __param(3, (0, common_1.Query)('genre')),
    __param(4, (0, common_1.Query)('originalLanguage')),
    __param(5, (0, common_1.Query)('vote')),
    __param(6, (0, common_1.Query)('releaseDate')),
    __param(7, (0, common_1.Query)('title')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], MoviesController.prototype, "getMovies", null);
exports.MoviesController = MoviesController = __decorate([
    (0, common_1.Controller)('api/movies'),
    __metadata("design:paramtypes", [movies_service_1.MoviesService])
], MoviesController);
//# sourceMappingURL=movies.controller.js.map