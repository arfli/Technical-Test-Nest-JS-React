export type ApiTodoStatus =
  | "created"
  | "on_going"
  | "completed"
  | "problem";

export interface Todo {
  id: number;
  title: string;
  status: ApiTodoStatus;
  problem_desc?: string;
}
