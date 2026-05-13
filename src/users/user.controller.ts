import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { UserService } from "./user.service";
import type { CreateUserDto } from "./user.dtos";


@Controller("/users/api")
export class UserController {
  constructor(private UserService: UserService) {}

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
}