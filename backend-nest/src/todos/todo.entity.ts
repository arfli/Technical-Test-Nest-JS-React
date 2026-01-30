import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
import { TodoStatus } from './enum/todos-enum';

@Entity('todos')
export class Todo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  title?: string;
  
  @Column({
    type: 'enum',
    enum: TodoStatus,
    default: TodoStatus.CREATED,
  })
  status: TodoStatus;

  @Column({ type: 'text', nullable: true })
  problem_desc: string | null; 

  @CreateDateColumn()
  created_at: Date;
}
