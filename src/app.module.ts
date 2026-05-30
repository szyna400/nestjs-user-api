import "reflect-metadata"
import { Module, ValidationPipe } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { UserModule } from "./users/user.module";


@Module({
  imports: [MongooseModule.forRoot("mongodb://localhost/nest3"), UserModule],
  providers: [
    {
      provide: "APP_PIPE",
      useValue: new ValidationPipe({
        transform: true
      })
    }
  ]
})

export class AppModule {}