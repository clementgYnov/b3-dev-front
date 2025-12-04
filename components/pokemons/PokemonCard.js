import Image from "next/image";
import Link from "next/link";

export default function PokemonCard({ pokemon }) {
    return (
        <div className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-gray-100 hover:border-purple-300 hover:-translate-y-2 flex flex-col items-center space-y-4">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-full p-4 group-hover:scale-110 transition-transform duration-300">
                <Image 
                    src={pokemon.sprites.regular} 
                    width={120} 
                    height={120} 
                    alt={pokemon.name.fr}
                    className="drop-shadow-lg"
                />
            </div>
            <h1 className="text-xl font-bold text-gray-800 text-center capitalize group-hover:text-purple-600 transition-colors duration-300">
                {pokemon.name.fr}
            </h1>
            <Link 
                className="mt-auto px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105" 
                href={`/pokemon/${pokemon.pokedex_id}`}
            >
                Voir le pokemon
            </Link>
        </div>
    )
}
