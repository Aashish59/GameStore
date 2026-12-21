// "/" - shows every game in a table, with Edit and Delete buttons.
import { useState } from "react";
import { Link } from "react-router";
import { useDeleteGame, useGames } from "../../src/hooks/useGames";

export function meta() {
  return [{ title: "Game Store" }];
}

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function Games() {
  const { data: games, isLoading, error } = useGames();
  const deleteGame = useDeleteGame();
  // Which game is waiting for "are you sure?" confirmation
  const [confirmId, setConfirmId] = useState<number | null>(null);

  if (isLoading) return <p className="page status">Loading games...</p>;
  if (error) return <p className="page status-error">{error.message}</p>;

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Games</h1>
        <Link to="/games/new" className="btn btn-primary">
          + Add game
        </Link>
      </div>

      {games?.length === 0 ? (
        <p className="empty">No games yet. Add your first one!</p>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Genre</th>
                <th>Price</th>
                <th>Release date</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {games?.map((game) => (
                <tr key={game.id}>
                  <td className="cell-name">{game.name}</td>
                  <td>{game.genre}</td>
                  <td>{currency.format(game.price)}</td>
                  <td>{game.releaseDate}</td>
                  <td className="cell-actions">
                    {confirmId === game.id ? (
                      <>
                        <span className="confirm-text">Delete?</span>
                        <button
                          onClick={() =>
                            deleteGame.mutate(game.id, {
                              onSettled: () => setConfirmId(null),
                            })
                          }
                          disabled={deleteGame.isPending}
                          className="link link-danger"
                        >
                          Yes
                        </button>
                        <button
                          onClick={() => setConfirmId(null)}
                          className="link link-plain"
                        >
                          No
                        </button>
                      </>
                    ) : (
                      <>
                        <Link to={`/games/${game.id}/edit`} className="link">
                          Edit
                        </Link>
                        <button
                          onClick={() => setConfirmId(game.id)}
                          className="link link-danger"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
