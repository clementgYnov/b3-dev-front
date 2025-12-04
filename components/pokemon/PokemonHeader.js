import Image from "next/image";
import Link from "next/link";

const getTypeGradient = (typeName) => {
    const gradients = {
        'Normal': 'from-gray-400 to-gray-500',
        'Feu': 'from-red-500 to-orange-600',
        'Eau': 'from-blue-400 to-blue-600',
        'Plante': 'from-green-400 to-green-600',
        'Électrik': 'from-yellow-400 to-yellow-500',
        'Glace': 'from-cyan-300 to-cyan-400',
        'Combat': 'from-orange-600 to-red-700',
        'Poison': 'from-purple-500 to-purple-700',
        'Sol': 'from-amber-600 to-amber-700',
        'Vol': 'from-indigo-400 to-indigo-500',
        'Psy': 'from-pink-500 to-pink-600',
        'Insecte': 'from-lime-500 to-lime-600',
        'Roche': 'from-stone-600 to-stone-700',
        'Spectre': 'from-violet-600 to-violet-700',
        'Dragon': 'from-indigo-600 to-indigo-800',
        'Ténèbres': 'from-gray-800 to-gray-900',
        'Acier': 'from-gray-500 to-gray-600',
        'Fée': 'from-pink-300 to-pink-400',
    };
    return gradients[typeName] || 'from-gray-400 to-gray-500';
};

const PokemonHeader = ({ pokemon }) => {
    const primaryType = pokemon.types?.[0]?.name || 'Normal';
    const gradient = getTypeGradient(primaryType);
    
    return (
        <div className="relative">
            {/* Bouton retour - positionné en dehors du header */}
            <Link 
                href="/"
                className="absolute top-4 left-4 z-20 bg-white hover:bg-yellow-400 text-gray-700 hover:text-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
            </Link>
            
            {/* Header avec gradient selon le type */}
            <div className={`bg-gradient-to-br ${gradient} rounded-t-3xl p-8 relative overflow-hidden`}>
                {/* Pattern décoratif */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-4 left-4 w-32 h-32 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute bottom-4 right-4 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                </div>
                
                {/* Numéro Pokédex */}
                <div className="relative z-10 text-center mb-6">
                    <span className="inline-block bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full text-white text-sm font-bold">
                        #{String(pokemon.pokedex_id).padStart(3, '0')}
                    </span>
                </div>
                
                {/* Image Pokemon */}
                <div className="relative z-10 flex justify-center mb-6">
                    <div className="relative">
                        <div className="absolute inset-0 bg-white/20 rounded-full blur-2xl scale-150"></div>
                        <div className="relative bg-white/10 backdrop-blur-sm rounded-full p-4 border-4 border-white/30">
                            <Image 
                                src={pokemon.sprites.regular} 
                                width={280} 
                                height={280} 
                                alt={pokemon.name.fr}
                                className="drop-shadow-2xl animate-pulse-slow"
                            />
                        </div>
                    </div>
                </div>
                
                {/* Nom */}
                <div className="relative z-10 text-center">
                    <h1 className="text-5xl md:text-6xl font-black text-white drop-shadow-lg capitalize mb-2">
                        {pokemon.name.fr}
                    </h1>
                </div>
            </div>
        </div>
    )
}

export default PokemonHeader;