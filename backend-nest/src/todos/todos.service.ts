import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Todo } from './todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';


@Injectable()
export class TodosService {
constructor(
@InjectRepository(Todo)
private readonly todoRepo: Repository<Todo>,
) {}


async findAll(search?: string): Promise<Todo[]> {
if (search) {
  return this.todoRepo.find({
    where: { title: ILike(`%${search}%`) },
    order: { created_at: 'DESC' },
  });
}


return this.todoRepo.find({ order: { created_at: 'DESC' } });
}


async create(dto: CreateTodoDto): Promise<Todo> {
  return this.todoRepo.save(
    this.todoRepo.create({
      title: dto.title,
    }),
  );
}


async update(id: number, dto: UpdateTodoDto): Promise<Todo> {
const todo = await this.todoRepo.findOne({ where: { id } });
if (!todo) throw new NotFoundException('Todo not found');


    if (dto.status) todo.status = dto.status;
    if (dto.title) todo.title = dto.title;

    if (dto.status === 'problem') {
      todo.problem_desc = dto.problem_desc ?? null;
    } else {
      todo.problem_desc = null;
    }


return this.todoRepo.save(todo);
}
}