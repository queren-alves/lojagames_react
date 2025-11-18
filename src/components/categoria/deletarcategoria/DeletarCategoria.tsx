import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { buscar, deletar } from "../../../services/Service";
import { ClipLoader } from "react-spinners";
import type Categoria from "../../../models/Categoria";
import { WarningIcon } from "@phosphor-icons/react";

function DeletarCategoria() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);
    const { id } = useParams<{ id: string }>();

    async function buscarCategoriaPorId() {
        try {
            await buscar(`/categorias/${id}`, setCategoria);
        } catch (error: any) {
            alert("Erro ao procurar categorias.")
        }
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarCategoriaPorId();
        }
    }, [id]);

    function retornar() {
        navigate("/categorias");
    }

    async function deletarCategoria() {
        setIsLoading(true);
        try {
            await deletar(`/categorias/${id}`);
            alert('Categoria deletada com sucesso.');
        } catch (error: any) {
            alert('Erro ao deletar a categoria.');
        }

        setIsLoading(false);
        retornar();
    }

    return (
        <div className="w-full h-[80vh] flex items-center justify-center">
            <div className="w-full max-w-xl bg-[#26272F] border border-[#353743] rounded-2xl shadow-xl">
                <div className="p-6 pb-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#2A2D35] flex items-center justify-center">
                        <span className="text-gray-400 text-2xl"><WarningIcon size={25} /></span>
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white">Apagar Categoria</h1>
                        <p className="text-gray-400 text-sm mt-1">
                            Tem certeza de que deseja excluir a categoria "{categoria.tipo}"?
                            Esta ação não pode ser desfeita e pode afetar os produtos associados.
                        </p>
                    </div>
                </div>
                <div className="border-t border-[#353743]"></div>
                <div className="flex justify-end gap-3 p-5">
                    <button onClick={retornar} className="px-5 py-2 rounded-lg border border-[#353743] text-gray-300 hover:bg-[#2A2D35] transition">
                        Cancelar
                    </button>
                    <button onClick={deletarCategoria} className="px-6 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold transition flex items-center justify-center">
                        {
                            isLoading ? (
                                <ClipLoader color="#ffffff" size={20} />
                            ) : (
                                <span>Apagar</span>
                            )
                        }
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DeletarCategoria