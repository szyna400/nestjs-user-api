import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Request } from "express";
import { Observable } from "rxjs";
import { Roles } from "src/decorators/role.decorator";
import jwt, { JwtPayload } from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET!

@Injectable()
export class AuthGuard implements CanActivate {

    constructor(private reflector: Reflector) {}

    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const req = context.switchToHttp().getRequest()
        const requiredRole = this.reflector.get(Roles, context.getHandler())
        const reqUser = jwt.verify(req.cookies["accessToken"], ACCESS_TOKEN_SECRET) as JwtPayload
        if (requiredRole !== reqUser.role) return false
        return true
    }
}