import PokemonHeader from "@/components/pokemon/PokemonHeader";
import PokemonTypes from "@/components/pokemon/PokemonTypes";
export default function Pokemon({ pokemon }) {
    console.log(pokemon);
    return (
        <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
            <PokemonHeader pokemon={pokemon} />
            <PokemonTypes types={pokemon.types} />
        </div>
    )
}