import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Flight } from "./entities/flight.entity";
import { CreateFlightDto } from "./dto/create-flight.dto";
import { UpdateFlightDto } from "./dto/update-flight.dto";

@Injectable()
export class FlightsService {
  constructor(
    @InjectRepository(Flight)
    private readonly flightRepo: Repository<Flight>
  ) {}

  create(dto: CreateFlightDto) {
    const flight = this.flightRepo.create(dto);
    return this.flightRepo.save(flight);
  }

  findAll() {
    return this.flightRepo.find({
      order: { id: "ASC" },
    });
  }

  async findOne(id: number) {
    const flight = await this.flightRepo.findOne({ where: { id } });
    if (!flight) throw new NotFoundException("Flight not found");
    return flight;
  }

  async update(id: number, dto: UpdateFlightDto) {
    const flight = await this.findOne(id);
    Object.assign(flight, dto);
    return this.flightRepo.save(flight);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.flightRepo.delete(id);
    return { deleted: true };
  }
}
