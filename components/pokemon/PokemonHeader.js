import Image from "next/image";

const PokemonHeader = ({ pokemon }) => {
    return (
        <div className="flex flex-col items-center space-y-6">
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-full p-6 shadow-lg">
                <Image 
                    src={pokemon.sprites.regular} 
                    width={200} 
                    height={200} 
                    alt={pokemon.name.fr}
                    className="drop-shadow-2xl"
                />
            </div>
            <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent text-center capitalize">
                {pokemon.name.fr}
            </h1>
        </div>
    )
}

export default PokemonHeader;