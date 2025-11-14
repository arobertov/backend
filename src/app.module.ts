import { Module, OnApplicationBootstrap } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { User } from './users/user.entity';
import { UsersService } from './users/users.service';
import { AuthModule } from './auth/auth.module';
import { PositionsModule } from './positions/positions.module';
import * as bcrypt from 'bcrypt';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      autoLoadEntities: true,
      synchronize: true,
    }),
    UsersModule,
    AuthModule,
    PositionsModule,
  ],
})
export class AppModule implements OnApplicationBootstrap {
  constructor(private readonly usersService: UsersService) {}

  async onApplicationBootstrap() {
    const users = await this.usersService.findAll();
    if (users.length === 0) {
  console.log('🌱 Seeding initial users...');
  const password = await bcrypt.hash('123456', 10);
  await this.usersService.create({ name: 'Alice', email: 'alice@example.com', password });
  await this.usersService.create({ name: 'Bob', email: 'bob@example.com', password });
  console.log('✅ Users seeded successfully.');
}
  }
}
