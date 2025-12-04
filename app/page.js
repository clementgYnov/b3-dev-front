import Pokemons from "@/components/pokemons/Pokemons";

export default function PokemonPage() {
    // tailwind belle page pour présenter les pokemons
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-6xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                        Pokemon
                    </h1>
                    <p className="text-xl text-gray-600 font-medium">Découvrez tous les pokémons</p>
                </div>
                <Pokemons />
            </div>
        </div>
    )
}