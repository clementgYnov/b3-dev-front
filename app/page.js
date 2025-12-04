import Pokemons from "@/components/pokemons/Pokemons";

export default function PokemonPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-red-500 via-red-400 to-yellow-400 relative overflow-hidden">
            {/* Pattern décoratif */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
            </div>
            
            <div className="relative z-10 max-w-7xl mx-auto py-12 px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-block mb-6">
                        <div className="bg-white/90 backdrop-blur-sm rounded-full px-8 py-4 shadow-2xl border-4 border-yellow-400">
                            <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-red-600 via-yellow-500 to-red-600 bg-clip-text text-transparent mb-2">
                                Pokédex
                            </h1>
                            <p className="text-lg md:text-xl text-gray-700 font-semibold">
                                Découvrez les 151 premiers Pokémon
                            </p>
                        </div>
                    </div>
                </div>
                
                {/* Grille de pokémons */}
                <Pokemons />
            </div>
        </div>
    )
}