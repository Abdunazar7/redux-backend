import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  ParseIntPipe,
  Patch,
  Delete,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from "@nestjs/swagger";
import { FlightsService } from "./flights.service";
import { CreateFlightDto } from "./dto/create-flight.dto";
import { UpdateFlightDto } from "./dto/update-flight.dto";

@ApiTags("flights")
@Controller("flights")
export class FlightsController {
  constructor(private readonly flightsService: FlightsService) {}

  @Post()
  @ApiOperation({ summary: "Create a new flight" })
  @ApiResponse({ status: 201, description: "Flight created successfully" })
  @ApiResponse({ status: 400, description: "Invalid input" })
  create(@Body() dto: CreateFlightDto) {
    return this.flightsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: "Get all flights" })
  @ApiResponse({ status: 200, description: "Returns all flights" })
  findAll() {
    return this.flightsService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Get flight by ID" })
  @ApiParam({ name: "id", description: "Flight ID", type: Number })
  @ApiResponse({ status: 200, description: "Returns the flight" })
  @ApiResponse({ status: 404, description: "Flight not found" })
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.flightsService.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update flight by ID" })
  @ApiParam({ name: "id", description: "Flight ID", type: Number })
  @ApiResponse({ status: 200, description: "Flight updated successfully" })
  @ApiResponse({ status: 404, description: "Flight not found" })
  update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateFlightDto) {
    return this.flightsService.update(id, dto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete flight by ID" })
  @ApiParam({ name: "id", description: "Flight ID", type: Number })
  @ApiResponse({ status: 200, description: "Flight deleted successfully" })
  @ApiResponse({ status: 404, description: "Flight not found" })
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.flightsService.remove(id);
  }
}
