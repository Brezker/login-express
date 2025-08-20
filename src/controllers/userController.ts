import { Controller, Post, Body, Get } from '@nestjs/common';
// import { UserCreateService } from '../services/userService';
import { UserCreateDTO } from '../DTOs/userCreateDTO';
import { UserEntity } from '../entities/userEntity';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';

// @Controller('users')
// export class UserController {
//   // constructor(private readonly userService: UserCreateService) {}

//   // @Post()
//   // async create(@Body() dto: UserCreateDTO): Promise<UserEntity> {
//     // return this.userService.userCreate(dto);
//   }

//   // @Get()
//   // async getAll(): Promise<UserEntity[]> {
//     // return this.userService.getAllUsers();
//   }
// }
