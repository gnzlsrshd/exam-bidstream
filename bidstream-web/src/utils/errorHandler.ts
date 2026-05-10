import { AxiosError } from "axios";
import { ApiError } from "../types/types";

export const errorHandler = (err: unknown) => {
  const error = err as AxiosError;
  const apiError: ApiError[] = error.response?.data as ApiError[];
  return apiError?.map((e) => e.message || e.msg).join("\n") || error.message;
};
