import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Subject } from './subject.entity';
import { TrainingController } from '../training.controller';
import { TeacherResolver } from '../resolvers/teacher.resolver';
import { Teacher } from './teacher.entity';
import { CourseResolver } from '../resolvers/course.resolver';
import { SubjectResolver } from '../resolvers/subject.resolver';
import { Course } from './course.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Subject, Teacher, Course])],
  providers: [TeacherResolver, SubjectResolver, CourseResolver],
  controllers: [TrainingController],
})
export class SchoolModule {}
