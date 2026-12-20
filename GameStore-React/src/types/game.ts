//if you get speilling errors, you will get the error on your code rather than getting it later while running the application. Also helpful to other coders to know waht kind of datatype you would be expecting.

// Mirrors GameSummaryDto (GET /games)
export interface GameSummary {
  id: number;
  name: string;
  genre: string;
  price: number;
  releaseDate: string; // DateOnly arrives as "2024-05-10"
}

// Mirrors GameDetailsDto (GET /games/{id}, POST /games)
export interface GameDetails {
  id: number;
  name: string;
  genreId: number;
  price: number;
  releaseDate: string;
}

// Mirrors GenreDto (GET /genres)
export interface Genre {
  id: number;
  name: string;
}

// Mirrors CreateGameDto and UpdateGameDto (same shape)
export interface GameFormData {
  name: string;
  genreId: number;
  price: number;
  releaseDate: string;
}