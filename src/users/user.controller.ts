import { Body, Controller, Get, Param, Post, Put, Res, Req, Delete, UseGuards } from "@nestjs/common";
import type { Response, Request } from "express"
import { UserService } from "./user.service";
import type { CreateUserDto, LoginCredentials, ResetPassword, UpdateUserDto } from "./user.dtos";
import { AuthGuard } from "src/guards/authentication.guard";
import { Roles } from "src/decorators/role.decorator";

@Controller("/users/api")
export class UserController {
  constructor(private UserService: UserService) {}

  @Post("/login")
  login(@Body() credentials: LoginCredentials, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    return this.UserService.login(credentials, req, res)
  }

  @Get("/")
  @Roles("admin")
  @UseGuards(AuthGuard)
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
  deleteUser(@Param("id") id: string, @Req() req: Request, @Res() res: Response) {
    return this.UserService.deleteUser(id, req, res)
  }

  @Post("/resetpassword")
  resetPassword(@Body() fields: ResetPassword) {
    return this.UserService.resetPassword(fields)
  }
}