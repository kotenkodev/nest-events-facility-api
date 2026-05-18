import { Parent, ResolveField, Resolver } from '@nestjs/graphql';
import { Course } from '../entities/course.entity';
import { Subject } from '../entities/subject.entity';
import { Teacher } from '../entities/teacher.entity';

@Resolver(() => Course)
export class CourseResolver {
  @ResolveField(() => Teacher)
  public async teacher(@Parent() course: Course): Promise<Teacher> {
    return await course.teacher;
  }

  @ResolveField(() => Subject)
  public async subject(@Parent() course: Course): Promise<Subject> {
    return await course.subject;
  }
}
