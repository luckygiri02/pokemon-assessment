"use client";
import { useEffect, useState } from "react";
import TypeTabs from "./TypeTabs";

export default function PokemonDetails() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const handler = async (e) => {
      const res = await fetch(e.detail);
      const json = await res.json();
      setData(json);
    };

    window.addEventListener("pokemonSelect", handler);
    return () =>
      window.removeEventListener("pokemonSelect", handler);
  }, []);

  if (!data)
    return <p className="text-sm text-gray-500">Select a Pokémon</p>;

  return (
    <div className="flex flex-col h-full">
      <h2 className="font-semibold mb-3 text-lg">
        Pokémon Types ({data.name})
      </h2>

      <TypeTabs details={data} />
    </div>
  );
}