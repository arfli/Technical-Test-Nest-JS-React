import { ApiTodoStatus } from "../types/todo";

export type UiStatus = {
  value: ApiTodoStatus;
  label: string;
  color: string;
};

export const STATUS_OPTIONS: UiStatus[] = [
  { value: "created",   label: "Created",   color: "secondary" },
  { value: "on_going",  label: "On Going",  color: "primary" },
  { value: "completed", label: "Completed", color: "success" },
  { value: "problem",   label: "Problem",   color: "danger" },
];

export const statusConfig = (value: ApiTodoStatus) =>
  STATUS_OPTIONS.find(s => s.value === value)!;
