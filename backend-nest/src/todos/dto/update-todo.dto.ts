import { IsNotEmpty, IsString, IsOptional, IsEnum } from 'class-validator';
import { TodoStatus } from '../enum/todos-enum';

export class UpdateTodoDto {
  @IsNotEmpty({ message: 'Title is required' })
  @IsString()
  title: string;

  @IsEnum(TodoStatus)
  @IsOptional()
  status?: TodoStatus;

  @IsOptional()
  @IsString()
  problem_desc?: string | null;
}
