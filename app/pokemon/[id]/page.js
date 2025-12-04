import Pokemon from "@/components/pokemon/Pokemon";

export default async function PokemonPage({ params }) {
    const { id } = await params
    const pokemon = await fetch(`${process.env.NEXT_PUBLIC_PokemonApiBaseUrl}/pokemon/${id}`);
    const pokemonData = await pokemon.json();
    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 py-8 px-4">
            <div className="max-w-5xl mx-auto relative pt-16 md:pt-8">
                <Pokemon key={pokemonData.id} pokemon={pokemonData} />
            </div>
        </div>
    )
}