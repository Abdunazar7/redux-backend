import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./entities/user.entity";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>
  ) {}

  create(dto: CreateUserDto) {
    const user = this.userRepo.create({
      ...dto,
      flightId: null,
    });
    return this.userRepo.save(user);
  }

  findAll() {
    return this.userRepo.find({
      order: { id: "ASC" },
    });
  }

  async findOne(id: number) {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  async update(id: number, dto: UpdateUserDto) {
    const user = await this.findOne(id);
    Object.assign(user, dto);
    return this.userRepo.save(user);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.userRepo.delete(id);
    return { deleted: true };
  }
  
  async assignFlightToUsers(flightId: number, userIds: number[]) {
    await this.userRepo
      .createQueryBuilder()
      .update()
      .set({ flightId })
      .where("id IN (:...ids)", { ids: userIds })
      .execute();

    return { assigned: true };
  }
}
