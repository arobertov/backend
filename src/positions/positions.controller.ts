import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { PositionsService } from './positions.service';
import { Position } from './entities/positions.entity';

@Controller('positions')
export class PositionsController {
  constructor(private readonly service: PositionsService) {}

  @Get()
  findAll(): Promise<Position[]> {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Position | null> {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<Position>): Promise<Position> {
    return this.service.create(data);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: Partial<Position>): Promise<Position | null> {
    return this.service.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number): Promise<{ id: number }> {
    return this.service.remove(id);
  }
}
