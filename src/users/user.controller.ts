import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { UserService } from "./user.service";
import type { CreateUserDto, LoginCredentials, ResetPassword, UpdateUserDto } from "./user.dtos";


@Controller("/users/api")
export class UserController {
  constructor(private UserService: UserService) {}

  @Get("/login")
  login(@Body() credentials: LoginCredentials) {
    return this.UserService.login(credentials)
  }

  @Get("/")
  getAllUsers() {
    return this.UserService.getUsers()
  }

  @Get("/:id")
  getUserById(@Param("id") id: string) {
    return this.UserService.getUserById(id)
  }

  @Post("/")
  createUser(@Body() user: CreateUserDto) {
    return this.UserService.createUser(user)
  }

  @Put("/:id")
  updateUser(@Body() user: UpdateUserDto, @Param("id") id: string) {
    return this.UserService.updateUser(id, user)
  }

  @Delete("/:id")
  deleteUser(@Param("id") id: string, req: Request) {
    return this.UserService.deleteUser(id, req)
  }

  @Post("/resetpassword")
  resetPassword(@Body() fields: ResetPassword) {
    return this.UserService.resetPassword(fields)
  }
}