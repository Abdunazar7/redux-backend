import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
} from "typeorm";
import { ApiProperty } from "@nestjs/swagger";
import { User } from "../../users/entities/user.entity";

@Entity({ name: "flights" })
export class Flight {
  @ApiProperty({ description: "Flight ID", example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: "Flight number", example: "AA123" })
  @Column({ type: "varchar", length: 50 })
  flightNum: string;

  @ApiProperty({ description: "Airline company", example: "American Airlines" })
  @Column({ type: "varchar", length: 255 })
  company: string;

  @ApiProperty({ description: "Departure time", example: "10:30" })
  @Column({ type: "varchar", length: 10 })
  departureTime: string;

  @ApiProperty({ description: "Arrival time", example: "14:45" })
  @Column({ type: "varchar", length: 10 })
  arrivalTime: string;

  @ApiProperty({ description: "Creation timestamp" })
  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;

  @ApiProperty({
    description: "Users assigned to this flight",
    type: () => [User],
  })
  @OneToMany(() => User, (user) => user.flight)
  users: User[];
}
