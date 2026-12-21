import { useState, type SubmitEvent } from "react";
import { Link } from "react-router";
import { useGenres } from "../hooks/useGames";
import type { GameFormData } from "../types/game";

type Props = {
  initialValues?: GameFormData;
  submitLabel: string;
  isSaving: boolean;
  errorMessage?: string;
  fieldErrors?: Record<string, string[]>;
  onSubmit: (data: GameFormData) => void;
};

type FormState = {
  name: string;
  genreId: string;
  price: string;
  releaseDate: string;
};

export function GameForm({
  initialValues,
  submitLabel,
  isSaving,
  errorMessage,
  fieldErrors = {},
  onSubmit,
}: Props) {
  const genres = useGenres();

  const [form, setForm] = useState<FormState>({
    name: initialValues?.name ?? "",
    genreId: initialValues ? String(initialValues.genreId) : "",
    price: initialValues ? String(initialValues.price) : "",
    releaseDate: initialValues?.releaseDate ?? "",

  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    onSubmit({
      name: form.name.trim(),
      genreId: Number(form.genreId),
      price: Number(form.price),
      releaseDate: form.releaseDate,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      {errorMessage && (
        <p className="alert">
          {errorMessage}
        </p>
      )}
      <Field label="Name" error={fieldErrors.name}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          maxLength={50}
          className={inputClass}
        />
      </Field>

      <Field label="Genre" error={fieldErrors.genreId}>
        <select
          name="genreId"
          value={form.genreId}
          onChange={handleChange}
          required
          disabled={genres.isLoading}
          className={inputClass}
        >


          <option value="">
            {genres.isLoading ? "Loading genres..." : "Select a genre"}
          </option>
          {genres.data?.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Price" error={fieldErrors.price}>
        <input
          name="price"
          type="number"
          step="0.01"
          min="1"
          max="100"
          value={form.price}
          onChange={handleChange}
          required
          className={inputClass}
        />
      </Field>

      <Field label="Release date" error={fieldErrors.releaseDate}>
        <input
          name="releaseDate"
          type="date"
          value={form.releaseDate}
          onChange={handleChange}
          required
          className={inputClass}
        />
      </Field>

      <div className="form-actions">
        <button type="submit" disabled={isSaving} className="btn btn-primary">
          {isSaving ? "Saving..." : submitLabel}
        </button>
        <Link to="/" className="btn btn-secondary">
          Cancel
        </Link>
      </div>
    </form>
  );
}

const inputClass = "input";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string[]
  children: React.ReactNode;
}) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {error && <span className="field-error">{error[0]}</span>}
    </label>
  )
}