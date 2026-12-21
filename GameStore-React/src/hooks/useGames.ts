// React Query hooks: one place for all data fetching and saving.
// Pages call these hooks instead of calling the API directly.
//useQuery reads data.
//useMutation changes data.
//useQueryClient gives access to the cache itself, so we can tell it "this data is out of date."
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createGame,
  deleteGame,
  getGames,
  getGame,
  updateGame,
} from "../api/games";
import { getGenres } from "../api/genre";
import type { GameFormData } from "../types/game";//TypeScript  import type imports only a type, not real code. Types exist only while you're writing code, to catch mistakes, and are removed when the app runs

const keys = {
  games: ["games"] as const,
  game: (id: number) => ["games", id] as const,
  genres: ["genres"] as const,
}

export function useGames() {
  return useQuery({ queryKey: keys.games, queryFn: getGames })
}

export function useGame(id: number | undefined) {
  return useQuery({
    queryKey: keys.game(id ?? 0),
    queryFn: () => getGame(id!),
    enabled: id !== undefined,
  });

}

export function useGenres() {
  return useQuery({
    queryKey: keys.genres,
    queryFn: getGenres,
    staleTime: Infinity,
  });
}

//onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.games }), //step by step:
//onSuccess means "after it worked…"
//invalidateQueries means "cross out" the saved data. Invalid means "no good anymore."
//{ queryKey: keys.games } says which data: everything in the games folder.

//Why cross it out? The notebook still has the old list(the input written by the user) without your new game. If we didn't cross it out, you'd go back to the list and your new game wouldn't be there. That's confusing! Once it's crossed out, the waiter sees "this is out of date" and goes back to the kitchen for the new list. Your new game shows up by itself.
export function useCreateGame() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: GameFormData) => createGame(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.games }),
  });
}

export function useUpdateGame(id: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: GameFormData) => updateGame(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.games }),
  });
}


export function useDeleteGame() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteGame(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.games }),
  });
}