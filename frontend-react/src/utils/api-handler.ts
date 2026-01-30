import { ApiError } from "../types/api-error";

export async function handleResponse<T>(res: Response): Promise<T> {
  if (res.ok) return res.json();

  let data: ApiError;
  try {
    data = await res.json();
  } catch {
    throw new Error("Unknown server error");
  }

  const messages = Array.isArray(data.message)
    ? data.message.join(", ")
    : data.message;

  const err = new Error(messages);
  (err as any).statusCode = data.statusCode;
  (err as any).raw = data;

  throw err;
}
