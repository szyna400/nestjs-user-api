import { SetMetadata } from "@nestjs/common";

export const NoJwt = () => SetMetadata("nojwt", true)