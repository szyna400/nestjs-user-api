import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";


@Schema({ strict: "throw" })
export class User {
    
    @Prop({ required: [true, "Username required"], unique: [true, "Username already exists."] })
    username: string

    @Prop()
    age: number

    @Prop({ required: [true, "Premium information required"]  })
    isPremium: boolean

    @Prop({ required: [true, "Password required"]  })
    password: string

    @Prop()
    role: string
}

export const UserSchema = SchemaFactory.createForClass(User)