import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { ICreateUserDto } from '../services/users.service';

@Controller('api/users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('createUser')
  async createUser(@Body() createUser: ICreateUserDto) {
    return await this.usersService.createUser(createUser);
  }
}
