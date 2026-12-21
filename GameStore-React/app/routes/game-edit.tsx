// "/games/:id/edit" - edit an existing game.
import { Link, useNavigate, useParams } from "react-router";
import { ApiError } from "../../src/api/client";
import { GameForm } from "../../src/components/GameForm";
import { useGame, useUpdateGame } from "../../src/hooks/useGames";

export function meta() {
  return [{ title: "Edit game | Game Store" }];
}

export default function EditGame() {
  const navigate = useNavigate();
  const id = Number(useParams().id); // the ":id" part of the URL
  const { data: game, isLoading, error: loadError } = useGame(id);
  const updateGame = useUpdateGame(id);
  const saveError = updateGame.error instanceof ApiError ? updateGame.error : null;

  if (isLoading) return <p className="page page-narrow status">Loading game...</p>;

  if (loadError || !game) {
    const notFound = loadError instanceof ApiError && loadError.status === 404;
    return (
      <div className="page page-narrow">
        <p className="status-error">
          {notFound ? "That game doesn't exist." : loadError?.message}
        </p>
        <Link to="/" className="link">
          Back to games
        </Link>
      </div>
    );
  }

  return (
    <div className="page page-narrow">
      <h1 className="page-title">Edit {game.name}</h1>
      {/* The form only appears once the game has loaded,
          so it starts filled in with the game's current values. */}
      <GameForm
        initialValues={game}
        submitLabel="Save changes"
        isSaving={updateGame.isPending}
        errorMessage={saveError?.message}
        fieldErrors={saveError?.fieldErrors}
        onSubmit={(data) =>
          updateGame.mutate(data, { onSuccess: () => navigate("/") })
        }
      />
    </div>
  );
}