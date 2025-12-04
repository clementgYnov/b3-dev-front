import Image from "next/image";

export default function PokemonTypes({ types }) {
    return (
        <div className="flex flex-row space-x-2">
            {types.map((type) => (
                <div key={type.name} className="flex flex-row space-x-2">
                    <p className="text-sm text-gray-500">{type.name}</p>
                    <Image className="" src={type.image} width={100} height={100} alt={type.name} />
                </div>
            ))}
        </div>
    )}