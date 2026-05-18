import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, Min, MinLength } from 'class-validator';

@InputType()
export class TeacherAddInput {
  @Field()
  @IsNotEmpty()
  @MinLength(2)
  name: string;
}
