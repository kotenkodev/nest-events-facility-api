import { Field, InputType } from '@nestjs/graphql';
import { IsEnum, IsNotEmpty, Min, MinLength } from 'class-validator';
import { Gender } from '../school.types';

@InputType()
export class TeacherAddInput {
  @Field()
  @IsNotEmpty()
  @MinLength(2)
  name: string;

  @Field(() => Gender)
  @IsNotEmpty()
  @IsEnum(Gender)
  gender: Gender;
}
