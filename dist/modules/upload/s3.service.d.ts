import { ConfigService } from '@nestjs/config';
export declare class S3Service {
    private configService;
    private s3Client;
    private bucket;
    constructor(configService: ConfigService);
    upload(fileBuffer: Buffer, key: string): Promise<string>;
}
