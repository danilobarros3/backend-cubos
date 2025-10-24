export declare const envConfig: () => {
    port: number;
    database: {
        host: string;
        port: number;
        username: string;
        password: string;
        database: string;
    };
    jwt: {
        secret: string;
        expiresIn: string;
    };
    aws: {
        bucketName: string;
        region: string;
        accessKeyId: string;
        secretAccessKey: string;
    };
    resend: {
        apiKey: string;
    };
};
