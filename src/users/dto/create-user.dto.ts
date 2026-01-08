import { IsString, IsInt, Min, Length } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
  @ApiProperty({
    description: "User name",
    example: "John Doe",
    minLength: 2,
    maxLength: 255,
  })
  @IsString()
  @Length(2, 255)
  name: string;

  @ApiProperty({
    description: "User age",
    example: 25,
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  age: number;

  @ApiProperty({
    description: "User country",
    example: "USA",
    minLength: 2,
    maxLength: 255,
  })
  @IsString()
  @Length(2, 255)
  country: string;
}
