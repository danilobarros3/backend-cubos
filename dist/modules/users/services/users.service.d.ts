import { PrismaService } from '../../../prisma/prisma.service';
export interface ICreateUserDto {
    name: string;
    email: string;
    password: string;
}
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    createUser(user: ICreateUserDto): Promise<{
        message: string;
    }>;
}
