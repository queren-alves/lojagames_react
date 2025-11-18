import { Link } from "react-router-dom"
import type Categoria from "../../../models/Categoria";
import { PencilSimpleIcon, TrashIcon } from "@phosphor-icons/react";

interface CardCategoriaProps {
    categoria: Categoria;
}

function CardCategoria({ categoria }: CardCategoriaProps) {
    return (
        <div className="bg-[#26272F] border border-[#353743] rounded-2xl p-6 flex flex-col justify-between shadow-md transition-all duration-300 hover:border-[#A02CFF]">
            <h2 className="text-white text-2xl font-semibold mb-6">{categoria.tipo}</h2>
            <div className="flex items-center gap-4 mt-auto w-full">
                <Link to={`/editarcategoria/${categoria.id}`} className="w-1/2 flex items-center justify-center gap-2 px-4 py-1 rounded-lg border border-[#3A3D45] text-gray-300 hover:bg-[#2f323b] transition">
                    <PencilSimpleIcon size={20} /> Editar
                </Link>
                <Link to={`/deletarcategoria/${categoria.id}`} className="w-1/2 flex items-center justify-center gap-2 px-4 py-1 rounded-lg border border-[#3A3D45] text-gray-300 hover:border-red-900 hover:bg-red-900 transition">
                    <TrashIcon size={20} /> Apagar
                </Link>
            </div>
        </div>
    )
}

export default CardCategoria