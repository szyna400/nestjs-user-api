<<<<<<< HEAD
import { Body, Controller, Get, Param, Post, Put, Res, Req } from "@nestjs/common";
import type { Response, Request } from "express"
=======
import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
>>>>>>> master
import { UserService } from "./user.service";
import type { CreateUserDto, LoginCredentials, ResetPassword, UpdateUserDto } from "./user.dtos";


@Controller("/users/api")
export class UserController {
  constructor(private UserService: UserService) {}

  @Get("/login")
  login(@Body() credentials: LoginCredentials, @Res({ passthrough: true }) res: Response) {
    return this.UserService.login(credentials, res)
  }

  @Get("/")
  getAllUsers(@Req() req: Request) {
    return this.UserService.getUsers(req)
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
  updateUser(@Body() user: UpdateUserDto, @Param("id") id: string, @Req() req: Request) {
    return this.UserService.updateUser(id, user, req)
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