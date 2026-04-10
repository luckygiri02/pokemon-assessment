import PokemonTable from "./components/PokemonTable";
import Pagination from "./components/Pagination";
import PokemonDetails from "./components/PokemonDetails";
import ErrorMessage from "./components/ErrorMessage";

async function fetchPokemon(url) {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error();
    return res.json();
  } catch {
    return null;
  }
}

export default async function Page({ searchParams }) {
  const offset = Number(searchParams?.offset) || 0;
  const limit = 10;

  const apiUrl = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`;
  const data = await fetchPokemon(apiUrl);

  if (!data) {
    return <ErrorMessage message="Failed to load Pokémon list" />;
  }

  return (
    <div className="h-screen bg-gray-200 p-4">
      <div className="h-full grid grid-cols-2 gap-6">

        <div className="bg-white border rounded-md p-3 flex flex-col">

          <h1 className="font-semibold mb-2 text-lg">
            Pokémon Table
          </h1>

          <div className="flex-1 overflow-auto">
            <PokemonTable list={data.results} offset={offset} />
          </div>

          <Pagination
            offset={offset}
            total={data.count}
            limit={limit}
          />

        </div>

        <div className="bg-white border rounded-md p-3">
          <PokemonDetails />
        </div>

      </div>
    </div>
  );
}