import { IsString, Length, IsNotEmpty } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateFlightDto {
  @ApiProperty({
    description: "Flight number",
    example: "AA123",
  })
  @IsString()
  @IsNotEmpty()
  flightNum: string;

  @ApiProperty({
    description: "Airline company name",
    example: "American Airlines",
    minLength: 2,
    maxLength: 255,
  })
  @IsString()
  @Length(2, 255)
  company: string;

  @ApiProperty({
    description: "Departure time",
    example: "10:30",
  })
  @IsString()
  departureTime: string;

  @ApiProperty({
    description: "Arrival time",
    example: "14:45",
  })
  @IsString()
  arrivalTime: string;
}
