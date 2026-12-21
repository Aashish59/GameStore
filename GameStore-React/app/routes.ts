import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/games.tsx"),
  route("games/new", "routes/game-new.tsx"),
  route("games/:id/edit", "routes/game-edit.tsx")
] satisfies RouteConfig;
