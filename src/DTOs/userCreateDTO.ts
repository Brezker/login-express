import { IsString, IsArray, MinLength } from 'class-validator';

export class UserCreateDTO {
  @IsString()
  @MinLength(3)
  username!: string;

  @IsString()
  @MinLength(6)
  password!: string;

  @IsArray()
  role!: string[];
}
