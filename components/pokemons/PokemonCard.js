import Image from "next/image";
import Link from "next/link";

const getTypeColor = (typeName) => {
    const colors = {
        'Normal': 'bg-gray-400',
        'Feu': 'bg-red-500',
        'Eau': 'bg-blue-500',
        'Plante': 'bg-green-500',
        'Électrik': 'bg-yellow-400',
        'Glace': 'bg-cyan-300',
        'Combat': 'bg-orange-600',
        'Poison': 'bg-purple-500',
        'Sol': 'bg-amber-600',
        'Vol': 'bg-indigo-400',
        'Psy': 'bg-pink-500',
        'Insecte': 'bg-lime-500',
        'Roche': 'bg-stone-600',
        'Spectre': 'bg-violet-600',
        'Dragon': 'bg-indigo-600',
        'Ténèbres': 'bg-gray-800',
        'Acier': 'bg-gray-500',
        'Fée': 'bg-pink-300',
    };
    return colors[typeName] || 'bg-gray-400';
};

export default function PokemonCard({ pokemon }) {
    const primaryType = pokemon.types?.[0]?.name || 'Normal';
    const typeColor = getTypeColor(primaryType);
    
    return (
        <Link href={`/pokemon/${pokemon.pokedex_id}`} className="block group">
            <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-gray-200 hover:border-yellow-400 hover:-translate-y-1">
                {/* Header avec numéro Pokédex */}
                <div className={`${typeColor} px-4 py-2 flex justify-between items-center`}>
                    <span className="text-white text-xs font-bold opacity-90">#{String(pokemon.pokedex_id).padStart(3, '0')}</span>
                    <div className="flex gap-1">
                        {pokemon.types?.slice(0, 2).map((type) => (
                            <span 
                                key={type.name}
                                className="bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] font-semibold text-white"
                            >
                                {type.name}
                            </span>
                        ))}
                    </div>
                </div>
                
                {/* Image Pokemon */}
                <div className="relative bg-gradient-to-b from-gray-50 to-white p-6 flex items-center justify-center min-h-[180px]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-100/0 via-yellow-100/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <Image 
                        src={pokemon.sprites.regular} 
                        width={140} 
                        height={140} 
                        alt={pokemon.name.fr}
                        className="relative z-10 drop-shadow-2xl group-hover:scale-110 transition-transform duration-300"
                    />
                </div>
                
                {/* Footer avec nom */}
                <div className="px-4 py-3 bg-gradient-to-b from-white to-gray-50 border-t border-gray-100">
                    <h2 className="text-lg font-bold text-gray-800 text-center capitalize group-hover:text-yellow-600 transition-colors duration-300">
                        {pokemon.name.fr}
                    </h2>
                </div>
            </div>
        </Link>
    )
}
