import { IsArray, IsInt } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class AssignFlightDto {
  @ApiProperty({
    description: "Flight ID to assign",
    example: 1,
  })
  @IsInt()
  flightId: number;

  @ApiProperty({
    description: "Array of user IDs to assign to the flight",
    example: [1, 2, 3],
    type: [Number],
  })
  @IsArray()
  userIds: number[];
}
