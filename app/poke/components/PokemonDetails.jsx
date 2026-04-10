"use client";
import { useEffect, useState } from "react";
import TypeTabs from "./TypeTabs";
import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";

export default function PokemonDetails() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const handler = async (e) => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(e.detail);
        if (!res.ok) throw new Error();

        const json = await res.json();
        setData(json);
      } catch {
        setError("Failed to load Pokémon details");
      } finally {
        setLoading(false);
      }
    };

    window.addEventListener("pokemonSelect", handler);

    return () =>
      window.removeEventListener("pokemonSelect", handler);
  }, []);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (!data)
    return <p className="text-sm text-gray-500">Select a Pokémon</p>;

  return (
    <div>
      <h2 className="font-semibold mb-3 text-lg">
        Pokémon Types ({data.name})
      </h2>

      <TypeTabs details={data} />
    </div>
  );
}