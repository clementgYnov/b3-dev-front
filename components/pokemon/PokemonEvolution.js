import Link from "next/link";
import Image from "next/image";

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

export default function PokemonEvolution({ evolution }) {
    if (!evolution || (!evolution.name && !evolution.name?.fr) || !evolution.pokedex_id) {
        return null;
    }

    const primaryType = evolution.types?.[0]?.name || 'Normal';
    const typeColor = getTypeColor(primaryType);
    
    // Gérer les différentes structures de condition d'évolution
    const getEvolutionCondition = () => {
        if (evolution.condition) {
            // Si c'est une chaîne avec "level" ou un nombre
            if (typeof evolution.condition === 'string') {
                const levelMatch = evolution.condition.match(/level[:\s]*(\d+)/i) || evolution.condition.match(/(\d+)/);
                if (levelMatch) {
                    return `Niveau ${levelMatch[1]}`;
                }
                return evolution.condition;
            }
            // Si c'est un nombre direct
            if (typeof evolution.condition === 'number') {
                return `Niveau ${evolution.condition}`;
            }
        }
        // Vérifier d'autres champs possibles
        if (evolution.level) {
            return `Niveau ${evolution.level}`;
        }
        if (evolution.evolution_condition) {
            return evolution.evolution_condition;
        }
        return null;
    };

    const condition = getEvolutionCondition();
    const pokemonName = evolution.name?.fr || evolution.name || 'Pokemon';

    return (
        <Link 
            href={`/pokemon/${evolution.pokedex_id}`}
            className="group block w-full max-w-[180px]"
        >
            <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-2 border-gray-200 hover:border-yellow-400 overflow-hidden hover:-translate-y-1">
                {/* Header avec type */}
                <div className={`${typeColor} px-4 py-2 flex justify-between items-center`}>
                    <span className="text-white text-xs font-bold opacity-90">
                        #{String(evolution.pokedex_id).padStart(3, '0')}
                    </span>
                    {evolution.types?.[0] && (
                        <span className="bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] font-semibold text-white">
                            {evolution.types[0].name}
                        </span>
                    )}
                </div>
                
                
                
                {/* Footer avec nom et level */}
                <div className="px-4 py-3 bg-gradient-to-b from-white to-gray-50 border-t border-gray-100">
                    <h3 className="text-base font-bold text-gray-800 text-center capitalize group-hover:text-yellow-600 transition-colors duration-300 mb-1">
                        {pokemonName}
                    </h3>
                    {condition && (
                        <div className="flex items-center justify-center gap-1 text-xs text-gray-600">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            <span className="font-semibold text-center">
                                {condition}
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </Link>
    );
}

