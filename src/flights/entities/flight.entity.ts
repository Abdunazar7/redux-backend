import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
} from "typeorm";
import { User } from "../../users/entities/user.entity";

@Entity({ name: "flights" })
export class Flight {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 50 })
  flightNum: string;

  @Column({ type: "varchar", length: 255 })
  company: string;

  @Column({ type: "varchar", length: 10 })
  departureTime: string;

  @Column({ type: "varchar", length: 10 })
  arrivalTime: string;

  @CreateDateColumn({ type: "timestamptz" })
  created_at: Date;

  @OneToMany(() => User, (user) => user.flight)
  users: User[];
}
