import { IsArray, IsInt } from "class-validator";

export class AssignFlightDto {
  @IsInt()
  flightId: number;

  @IsArray()
  userIds: number[];
}
