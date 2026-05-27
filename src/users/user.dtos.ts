export type CreateUserDto = {
    username: string,
    age?: number,
    isPremium: boolean,
    password: string
}

export type UpdateUserDto = {
    username?: string,
    age?: number,
    isPremium?: boolean,
    password?: string
}

export type LoginCredentials = {
    username: string,
    password: string
}

export type ResetPassword = {
    username: string,
    password: string
}