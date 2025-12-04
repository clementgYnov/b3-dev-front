import PokemonCard from "@/components/pokemons/PokemonCard";

export default async function Pokemons() {
    const response = await fetch(`${process.env.NEXT_PUBLIC_PokemonApiBaseUrl}/pokemon`);
    const data = await response.json();
    const pokemons = data;
    const onlyFirstPokemons = pokemons.slice(0, 151);
    console.log(onlyFirstPokemons[0].pokedex_id);
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 md:gap-6">
            {onlyFirstPokemons.map((pokemon) => 
                <PokemonCard key={"pokemon-" + pokemon.pokedex_id} pokemon={pokemon}/>
            )}
        </div>
    )
}