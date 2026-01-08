import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Flight } from "../../flights/entities/flight.entity";

@Entity({ name: "users" })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 255 })
  name: string;

  @Column({ type: "int" })
  age: number;

  @Column({ type: "varchar", length: 255 })
  country: string;

  @Column({ nullable: true })
  flightId: number | null;

  @ManyToOne(() => Flight, (flight) => flight.users, {
    nullable: true,
    onDelete: "SET NULL",
  })
  @JoinColumn({ name: "flightId" })
  flight: Flight | null;
}
