// "/games/new" - add a game.
import { useNavigate } from "react-router";
import { ApiError } from "../../src/api/client";
import { GameForm } from "../../src/components/GameForm";
import { useCreateGame } from "../../src/hooks/useGames";

export function meta() {
  return [{ title: "Add game | Game Store" }];
}

export default function NewGame() {
  const navigate = useNavigate();
  const createGame = useCreateGame();
  const error = createGame.error instanceof ApiError ? createGame.error : null;

  return (
    <div className="page page-narrow">
      <h1 className="page-title">Add game</h1>
      <GameForm
        submitLabel="Add game"
        isSaving={createGame.isPending}
        errorMessage={error?.message}
        fieldErrors={error?.fieldErrors}
        // After saving, go back to the list
        onSubmit={(data) =>
          createGame.mutate(data, { onSuccess: () => navigate("/") })
        }
      />
    </div>
  );
}