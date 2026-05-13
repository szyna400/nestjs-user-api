export type CreateUserDto = {
    username: string,
    age?: number,
    isPremium: boolean,
    password: string
}