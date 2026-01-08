import { IsString, IsInt, Min, Length } from "class-validator";

export class CreateUserDto {
  @IsString()
  @Length(2, 255)
  name: string;

  @IsInt()
  @Min(1)
  age: number;

  @IsString()
  @Length(2, 255)
  country: string;
}
