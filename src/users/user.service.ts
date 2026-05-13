import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { User } from "../schemas/UserSchema";
import mongoose, { Model } from "mongoose"
import { CreateUserDto } from "./user.dtos";
import bcrypt from "bcrypt"


@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private UserModel: Model<User>) {}

  async getUsers() {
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
      password: await bcrypt.hash(user.password, 13)
    }

    return this.UserModel.insertOne(newUser)
  }
}