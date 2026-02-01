import { IsEmail, IsString, Length } from "class-validator";

export class CreateUserDto {
    @IsString()
    name: string

    @IsEmail()
    email: string

    @IsString()
    @Length(8, 128)
    password: string
}
