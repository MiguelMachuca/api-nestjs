import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
    @ApiProperty({ description: 'The email of the user', example: 'user@example.com' })
    @IsEmail()
    readonly email: string;

    @ApiProperty({ description: 'The password of the user', minLength: 6, example: 'password123' })
    @IsString()
    @MinLength(6)
    readonly password: string;
}
