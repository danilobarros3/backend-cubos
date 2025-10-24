import { ConfigService } from "@nestjs/config";
export declare class EmailService {
    private configService;
    private resend;
    constructor(configService: ConfigService);
    sendMovieReleaseNotification(userEmail: string, movieTitle: string, releaseDate: Date, imageUrl: string, trailerUrl: string, userName: string): Promise<import("resend").CreateEmailResponse>;
}
