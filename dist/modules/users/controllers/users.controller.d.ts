import { UsersService } from '../services/users.service';
import { ICreateUserDto } from '../services/users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    createUser(createUser: ICreateUserDto): Promise<{
        message: string;
    }>;
}
