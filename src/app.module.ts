import "reflect-metadata"
import { Module, ValidationPipe } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { UserModule } from "./users/user.module";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { APP_GUARD } from "@nestjs/core";

@Module({
<<<<<<< HEAD
  imports: [MongooseModule.forRoot("mongodb://localhost/nest3"), UserModule],
  providers: [
    {
      provide: "APP_PIPE",
      useValue: new ValidationPipe({
        transform: true
      })
    }
  ]
=======
  imports: [
    MongooseModule.forRoot("mongodb://localhost/nest3"), 
    UserModule,
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 10000,
          limit: 15
        }
      ]
    })
  ],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }]
>>>>>>> feat/rate-limiting
})

export class AppModule {}