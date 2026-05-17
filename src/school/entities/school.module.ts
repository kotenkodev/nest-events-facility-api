import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Subject } from './subject.entity';
import { TrainingController } from '../training.controller';
import { TeacherResolver } from '../resolvers/teacher.resolver';
import { Teacher } from './teacher.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Subject, Teacher])],
  providers: [TeacherResolver],
  controllers: [TrainingController],
})
export class SchoolModule {}
