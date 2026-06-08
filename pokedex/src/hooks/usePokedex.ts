import { useEffect, useState } from "react";

const BASE_URL = "https://pokeapi.co/api/v2/pokemon/";

export type Pokemon = {
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
  };
  types: {
    type: {
      name: string;
    };
  }[];
};

export default function usePokedex(pokemonName: string) {
  const [data, setData] = useState<Pokemon | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (pokemonName === "") {
      return;
    }

    async function buscarPokemon() {
      setLoading(true);
      setError(null);
      setData(null);

      try {
        const response = await fetch(BASE_URL + pokemonName.toLowerCase());

        if (!response.ok) {
          throw new Error("Pokemon nao encontrado");
        }

        const result: Pokemon = await response.json();
        setData(result);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Erro ao buscar pokemon");
        }
      }

      setLoading(false);
    }

    buscarPokemon();
  }, [pokemonName]);

  return { data, error, loading };
}
