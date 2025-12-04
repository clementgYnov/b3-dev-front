import Pokemon from "@/components/pokemon/Pokemon";

export default async function PokemonPage({ params }) {
    const { id } = await params
    const pokemon = await fetch(`${process.env.NEXT_PUBLIC_PokemonApiBaseUrl}/pokemon/${id}`);
    const pokemonData = await pokemon.json();
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <Pokemon key={pokemonData.id} pokemon={pokemonData} />
            </div>
        </div>
    )
}