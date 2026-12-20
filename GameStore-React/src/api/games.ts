import { api } from "./client";
import type { GameDetails, GameFormData, GameSummary } from "../types/game";

export const getGames = async () => {
  const response = await api.get<GameSummary[]>("/games");
  return response.data;
};

export const getGame = async (id: number) => {
  const response = await api.get<GameDetails>(`/games/${id}`);
  return response.data;
};

export const createGame = async (data: GameFormData) => {
  const response = await api.post<GameDetails>("/games", data); // no JSON.stringify needed
  return response.data;
};

export const updateGame = async (id: number, data: GameFormData) => {
  await api.put(`/games/${id}`, data); // 204, nothing to return
};

export const deleteGame = async (id: number) => {
  await api.delete(`/games/${id}`); // 204, nothing to return
};