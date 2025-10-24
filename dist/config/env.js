"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.envConfig = void 0;
const envConfig = () => ({
    port: parseInt(process.env.PORT ?? '3000', 10),
    database: {
        host: process.env.DATABASE_HOST ?? 'localhost',
        port: parseInt(process.env.DATABASE_PORT ?? '5432', 10),
        username: process.env.DATABASE_USERNAME ?? 'root',
        password: process.env.DATABASE_PASSWORD ?? 'root',
        database: process.env.DATABASE_NAME ?? 'cubos',
    },
    jwt: {
        secret: process.env.JWT_SECRET ?? '',
        expiresIn: '3d',
    },
    aws: {
        bucketName: process.env.AWS_BUCKET_NAME ?? '',
        region: process.env.AWS_REGION ?? '',
        accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? '',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? '',
    },
    resend: {
        apiKey: process.env.RESEND_API_KEY ?? '',
    },
});
exports.envConfig = envConfig;
//# sourceMappingURL=env.js.map