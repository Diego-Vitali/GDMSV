import { useState } from "react";
import "./Pokedex.css";
import usePokedex from "../hooks/usePokedex";
import PokeCard from "./PokeCard";

export default function Pokedex() {
  const [nome, setNome] = useState("");
  const [termoBusca, setTermoBusca] = useState("");

  const { data, error, loading } = usePokedex(termoBusca);

  function buscarPokemon(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTermoBusca(nome.trim());
  }

  return (
    <main className="container py-4">
      <div className="pokedex-box mx-auto">
        <h1 className="h3 mb-3 text-center">Pokedex</h1>

        <form onSubmit={buscarPokemon}>
          <div className="mb-3">
            <label className="form-label" htmlFor="pokemon">
              Nome do Pokemon
            </label>
            <input
              className="form-control"
              id="pokemon"
              type="text"
              placeholder="Ex: pikachu"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
            />
          </div>

          <button className="btn btn-primary w-100" type="submit">
            Buscar
          </button>
        </form>

        {loading && <p className="text-secondary mt-3">Carregando...</p>}
        {error && <p className="alert alert-danger mt-3">{error}</p>}

        {data && <PokeCard pokemon={data} />}
      </div>
    </main>
  );
}
