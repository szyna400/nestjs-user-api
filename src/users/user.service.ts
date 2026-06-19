import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { User } from "../schemas/UserSchema";
import mongoose, { Model } from "mongoose"
import { CreateUserDto, LoginCredentials, ResetPasswordDto, UpdateUserDto } from "./user.dtos";
import bcrypt from "bcrypt"
import jwt, { JwtPayload } from "jsonwebtoken"
import { Request, Response } from "express";
import dotenv from "dotenv"

dotenv.config()

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET!
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET!

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private UserModel: Model<User>) {}
  
  async login(credentials: LoginCredentials, req: Request, res: Response) {
    // if (req.cookies["accessToken"]) throw new ConflictException("User already logged in")
    if (Object.keys(credentials).length < 2) throw new BadRequestException("Please provide all the credentials")

    const user = await this.UserModel.findOne({ username: credentials.username })
    if (!user) throw new NotFoundException("Incorrect username")

    const isValid = await bcrypt.compare(credentials.password, user.password)
    if (!isValid) throw new UnauthorizedException("Incorrect password")

    const accessToken = jwt.sign({ username: user.username, role: user.role }, ACCESS_TOKEN_SECRET)
    const refreshToken = jwt.sign({ usename: user.username, role: user.role }, REFRESH_TOKEN_SECRET)

    res.clearCookie("accessToken")
    res.clearCookie("refreshToken")
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 1000 * 60 * 15
    })

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 1000 * 60 * 60 * 24
    })

    return `Success! You are now logged as ${user.username}`
  }

  async getUsers(req: Request) {
    console.log(req.cookies);
    return this.UserModel.find()
  }

  async getUserById(id: string) {
    const user = this.UserModel.findById(id)
    if (!user) throw new NotFoundException("Unable to find a user with such ID.")
    
    return user
  }

  async createUser(user: CreateUserDto) {
    if (!Object.keys(user).length) throw new BadRequestException("Please specify the fields in order to create the user.")

      const newUser = {
      ...user,
      password: await bcrypt.hash(user.password, 13),
    }

    return this.UserModel.insertOne(newUser)
  }

  async updateUser(id: string, fields: UpdateUserDto, req: Request) {
    const user = await this.UserModel.findById(id).lean()
    if (!user) throw new NotFoundException("Unable to find a user with such ID.")

    if (!Object.keys(fields)) throw new BadRequestException("Please specify at least one field.")

    const expectedUser = jwt.verify(req.cookies["accessToken"], ACCESS_TOKEN_SECRET) as JwtPayload
    if (expectedUser.username !== user.username) throw new UnauthorizedException()
    
    const userEntries = Object.values(user)
    const fieldsEntries = Object.values(fields)

    if (fields.password) {
      const checkPasswords = await bcrypt.compare(fields.password, user.password)
      if (checkPasswords) throw new BadRequestException("New password can't be the same as old password.")
      fields.password = await bcrypt.hash(fields.password, 13)
    }

    for (let userVal of userEntries) {
      for (let fieldVal of fieldsEntries) {
        if (userVal == fieldVal) throw new BadRequestException(`Some value is the same as the previous value.`)
      }
    }

    return await this.UserModel.findByIdAndUpdate(id, fields, { returnDocument: "after" })
  }

    async deleteUser(id: string, req: Request, res: Response) {

      const user = await this.UserModel.findById(id)
      if (!user) throw new NotFoundException("Unable to find a user with such ID.")

      const expectedUser = jwt.verify(req.cookies["accessToken"], ACCESS_TOKEN_SECRET) as JwtPayload
      if (expectedUser.username !== user.username && expectedUser.role !== "admin") throw new UnauthorizedException()  

      res.clearCookie("accessToken")
      res.clearCookie("refreshToken")

      return this.UserModel.findByIdAndDelete(id)
    }

    async resetPassword(fields: ResetPasswordDto) {

      const { username, password } = fields
      const user = await this.UserModel.findOne({ username: username })
      if (!user) throw new NotFoundException("Unable to find a user with such username.")

      const sameCheck = await bcrypt.compare(password, user.password)
      if (sameCheck) throw new BadRequestException("New password can't be the same as the old password.")

      const newPassword = await bcrypt.hash(password, 12)

      return await this.UserModel.findOneAndUpdate({username: username}, { password: newPassword }, { returnDocument: "after" })
    }
}