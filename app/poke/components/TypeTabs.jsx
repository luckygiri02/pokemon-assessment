"use client";
import { useState } from "react";

export default function TypeTabs({ details }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="flex border-b mb-3">
        {details.types.map((t, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`px-4 py-1 text-sm border ${
              active === i ? "bg-gray-300" : "bg-gray-100"
            }`}
          >
            {t.type.name}
          </button>
        ))}
      </div>

      <div className="text-sm">
        <p>Game Indices: {details.game_indices.length}</p>
        <p className="mt-1">Moves: {details.moves.length}</p>
      </div>
    </div>
  );
}