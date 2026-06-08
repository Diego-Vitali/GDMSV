import type { Pokemon } from "../hooks/usePokedex";

export default function PokeCard(props: { pokemon: Pokemon }) {
  const pokemon = props.pokemon;

  return (
    <div className="card mt-4">
      <div className="card-body text-center">
        <h2 className="h4 text-capitalize">{pokemon.name}</h2>

        {pokemon.sprites.front_default && (
          <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
            className="pokemon-img"
          />
        )}

        <p className="mb-1">Altura: {pokemon.height * 10} cm</p>
        <p className="mb-1">Peso: {pokemon.weight / 10} kg</p>
        <p className="mb-0">
          Tipos: {pokemon.types.map((item) => item.type.name).join(", ")}
        </p>
      </div>
    </div>
  );
}
