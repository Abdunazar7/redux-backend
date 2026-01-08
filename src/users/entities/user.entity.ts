import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { ApiProperty } from "@nestjs/swagger";
import { Flight } from "../../flights/entities/flight.entity";

@Entity({ name: "users" })
export class User {
  @ApiProperty({ description: "User ID", example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: "User name", example: "John Doe" })
  @Column({ type: "varchar", length: 255 })
  name: string;

  @ApiProperty({ description: "User age", example: 25 })
  @Column({ type: "int" })
  age: number;

  @ApiProperty({ description: "User country", example: "USA" })
  @Column({ type: "varchar", length: 255 })
  country: string;

  @ApiProperty({
    description: "Flight ID (nullable)",
    example: 1,
    nullable: true,
  })
  @Column({ nullable: true })
  flightId: number | null;

  @ApiProperty({
    description: "Assigned flight",
    type: () => Flight,
    nullable: true,
  })
  @ManyToOne(() => Flight, (flight) => flight.users, {
    nullable: true,
    onDelete: "SET NULL",
  })
  @JoinColumn({ name: "flightId" })
  flight: Flight | null;
}
