import { Body, Controller, Get, Param, Post, Put, Res, Req, Delete, UseGuards } from "@nestjs/common";
import type { Response, Request } from "express"
import { UserService } from "./user.service";
import type { CreateUserDto, LoginCredentials, ResetPasswordDto, UpdateUserDto } from "./user.dtos";
import { AuthGuard } from "src/guards/authentication.guard";
import { Roles } from "src/decorators/role.decorator";
import { JwtGuard } from "src/guards/jwt.guard";
import { NoJwt } from "src/decorators/noJwt.decorator";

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
  @UseGuards(JwtGuard)
  getUserById(@Param("id") id: string) {
    return this.UserService.getUserById(id)
  }

  @Post("/")
  @UseGuards(JwtGuard)
  createUser(@Body() user: CreateUserDto) {
    return this.UserService.createUser(user)
  }

  @Put("/:id")
  @UseGuards(JwtGuard)
  updateUser(@Body() user: UpdateUserDto, @Param("id") id: string, @Req() req: Request) {
    return this.UserService.updateUser(id, user, req)
  }

  @Delete("/:id")
  @UseGuards(JwtGuard)
  deleteUser(@Param("id") id: string, @Req() req: Request, @Res() res: Response) {
    return this.UserService.deleteUser(id, req, res)
  }

  @Post("/resetpassword")
  @UseGuards(JwtGuard)
  resetPassword(@Body() fields: ResetPasswordDto) {
    return this.UserService.resetPassword(fields)
  }
}