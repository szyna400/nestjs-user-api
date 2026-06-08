import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { UserModule } from "./users/user.module";
import { APP_GUARD } from "@nestjs/core";
import { JwtGuard } from "./guards/jwt.guard";


@Module({
  imports: [MongooseModule.forRoot("mongodb://localhost/nest3"), UserModule],
})

export class AppModule {}