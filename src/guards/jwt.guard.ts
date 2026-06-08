import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Observable } from "rxjs";
import { Reflector } from "@nestjs/core";
import dotenv from "dotenv"
import { NoJwt } from "src/decorators/noJwt.decorator";
dotenv.config()

@Injectable()
export class JwtGuard implements CanActivate {

    constructor(private reflector: Reflector) {}

    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const noJwtCheck = this.reflector.get(NoJwt, context.getHandler())
        console.log(noJwtCheck);
        if (noJwtCheck) return true
        
        const req = context.switchToHttp().getRequest()
        const reqToken = req.headers["authorization"].split(" ")[1]
        console.log(req.cookies);
        if (reqToken !== req.cookies.accessToken || !req.cookies.accessToken) return false

        return true
    }
}