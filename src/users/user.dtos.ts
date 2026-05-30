import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, Length } from "class-validator"

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    @Length(3, 24)
    username: string

    @IsNumber()
    @IsOptional()
    age?: number

    @IsBoolean()
    isPremium: boolean

    @IsNotEmpty()
    @IsString()
    @Length(5, 50)
    password: string
}

export class UpdateUserDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    username?: string

    @IsOptional()
    @IsNumber()
    age?: number

    @IsOptional()
    @IsBoolean()
    isPremium?: boolean

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    password?: string
}

export class LoginCredentials {
    @IsString()
    @IsNotEmpty()
    username: string

    @IsBoolean()
    password: string
}

export class ResetPasswordDto {
    @IsString()
    @IsNotEmpty()
    username: string

    @IsBoolean()
    password: string
}