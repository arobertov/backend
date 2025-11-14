import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Position } from './entities/positions.entity';

@Injectable()
export class PositionsService {
  constructor(
    @InjectRepository(Position)
    private repo: Repository<Position>,
  ) {}

  findAll(): Promise<Position[]> {
    return this.repo.find();
  }

  findOne(id: number): Promise<Position | null> {
    return this.repo.findOneBy({ id });
  }

  async create(data: Partial<Position>): Promise<Position> {
    const position = this.repo.create(data);
    return this.repo.save(position);
  }

  async update(id: number, data: Partial<Position>): Promise<Position | null> {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<{ id: number }> {
    await this.repo.delete(id);
    return { id };
  }
}
