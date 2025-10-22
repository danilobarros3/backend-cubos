import { S3Service } from './s3.service';
export declare class UploadService {
    private readonly s3Service;
    constructor(s3Service: S3Service);
    uploadFile(file: Express.Multer.File): Promise<{
        url: string;
    }>;
    private validateFileType;
}
