import { IsString, Length, IsNotEmpty } from "class-validator";

export class CreateFlightDto {
  @IsString()
  @IsNotEmpty()
  flightNum: string;

  @IsString()
  @Length(2, 255)
  company: string;

  @IsString()
  departureTime: string;

  @IsString()
  arrivalTime: string;
}
