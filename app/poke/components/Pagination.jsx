"use client";
import { useRouter } from "next/navigation";

export default function Pagination({ offset, total, limit }) {
  const router = useRouter();

  const nextOffset = offset + limit;
  const prevOffset = offset - limit;
  const currentPage = Math.floor(offset / limit) + 1;

  return (
    <div className="flex justify-between items-center mt-2 text-sm">

      <span>Total: {total}</span>

      <div className="flex items-center gap-3">

        <button
          onClick={() => router.push(`/poke?offset=${prevOffset}`)}
          disabled={offset === 0}
        >
          Prev.
        </button>

        <span>{currentPage}</span>

        <button
          onClick={() => router.push(`/poke?offset=${nextOffset}`)}
          disabled={nextOffset >= total}
        >
          Next
        </button>

      </div>

    </div>
  );
}