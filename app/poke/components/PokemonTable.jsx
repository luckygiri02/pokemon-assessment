"use client";

export default function PokemonTable({ list, offset = 0 }) {
  const handleClick = (url) => {
    window.dispatchEvent(
      new CustomEvent("pokemonSelect", { detail: url })
    );
  };

  return (
    <table className="w-full text-sm border border-gray-300">

      <thead className="bg-gray-200 sticky top-0">
        <tr>
          <th className="p-2 w-16 border">Sr. No.</th>
          <th className="p-2 text-left border">Poke Name</th>
        </tr>
      </thead>

      <tbody>
        {list.map((item, index) => (
          <tr
            key={item.name}
            onClick={() => handleClick(item.url)}
            className="border cursor-pointer hover:bg-gray-100"
          >
            <td className="p-2 text-center border">
              {offset + index + 1}
            </td>

            <td className="p-2 border capitalize">
              {item.name}
            </td>
          </tr>
        ))}
      </tbody>

    </table>
  );
}