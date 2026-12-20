// It handles three things specific to your backend:
// - axios throws on HTTP errors (400/404/500) automatically, so no response.ok check is needed.
// - Validation errors (400) are read from .NET's ProblemDetails format, so each form field can show its own message.
// - Results.NoContent() (204) is handled by axios automatically, so there's no special case.
import axios, { type AxiosError } from "axios";

const BASE_URL = "/api";

// The shape of .NET's error response (ProblemDetails)
interface ProblemDetails {
  title?: string;
  status?: number;
  errors?: Record<string, string[]>;
}

export class ApiError extends Error {
  status: number;
  fieldErrors: Record<string, string[]>;

  constructor(status: number, message: string, fieldErrors: Record<string, string[]> = {}) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

// One shared axios instance. games.ts and genres.ts import this.
export const api = axios.create({
  baseURL: BASE_URL,
});

// Runs on every response and turns axios errors into ApiError.
api.interceptors.response.use(
  (response) => response, // success: pass it through unchanged
  (error: AxiosError<ProblemDetails>) => {
    // No response at all: backend not running or proxy misconfigured
    if (!error.response) {
      return Promise.reject(
        new ApiError(0, "Could not reach the server. Is the backend running?")
      );
    }

    const { status, data } = error.response;
    let message = `Request failed with status ${status}`;
    const fieldErrors: Record<string, string[]> = {};

    // .NET validation errors come back as ProblemDetails:
    // { title: "...", status: 400, errors: { "Name": ["The Name field is required."] } }
    if (data?.title) message = data.title;
    if (data?.errors) {
      for (const [key, messages] of Object.entries(data.errors)) {
        const field = key.charAt(0).toLowerCase() + key.slice(1); // "Name" -> "name"
        fieldErrors[field] = messages;
      }
    }

    return Promise.reject(new ApiError(status, message, fieldErrors));
  }
);