import { IsOptional, IsString, Max, MaxLength, Min, MinLength } from "class-validator";

export class UpdateProfileDto {

    @IsOptional()
    @IsString()
    @MinLength(3)
    @MaxLength(20)
    username?: string;
}