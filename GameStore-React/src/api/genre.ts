import { api } from "./client";
import type { Genre } from "../types/game";

export const getGenres = async () => {
  const response = await api.get<Genre[]>("/genres");
  return response.data;
};