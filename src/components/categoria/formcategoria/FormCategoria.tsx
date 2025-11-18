import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import { atualizar, buscar, cadastrar } from "../../../services/Service";
import { ClipLoader } from "react-spinners";

function FormCategoria() {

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

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value
        });
    }

    async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);
        if (id !== undefined) {
            try {
                await atualizar('/categorias', categoria, setCategoria);
                alert('A Categoria foi atualizada com sucesso.')
            } catch (error: any) {
                alert('Erro ao atualizar a categoria.');
            }
        } else {
            try {
                await cadastrar('/categorias', categoria, setCategoria);
                alert('A Categoria foi cadastrada com sucesso.')
            } catch (error: any) {
                alert('Erro ao cadastrar a categoria.');
            }
        }

        setIsLoading(false);
        retornar();
    }

    return (
        <div className="container mx-auto flex flex-col items-center justify-center py-10">
            <div className="w-full max-w-2xl bg-[#26272F] border border-[#353743] shadow-xl rounded-2xl">
                <div className="p-6 pb-4">
                    <h1 className="text-3xl font-semibold text-white">
                        {id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}
                    </h1>
                </div>
                <div className="border-t border-[#353743]"></div>
                <form className="p-6 flex flex-col gap-6" onSubmit={gerarNovaCategoria}>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="tipo" className="text-gray-300 text-sm font-medium">Nome da Categoria</label>
                        <input type="text" placeholder="Digite o nome da categoria" name="tipo" className="bg-[#1A1C22] border border-[#353743] text-white placeholder-gray-500 
                        rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500" value={categoria.tipo} onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)} />
                    </div>
                    <div className="border-t border-[#353743] mt-4"></div>
                    <div className="flex justify-end gap-3">
                        <button type="button" onClick={() => navigate("/categorias")} className="px-5 py-2 rounded-lg border border-[#353743] text-gray-300 hover:bg-[#2A2D35] transition">
                            Cancelar
                        </button>
                        <button className="px-6 py-2 rounded-lg bg-[#A02CFF] hover:bg-purple-800 text-white font-semibold transition flex items-center justify-center" type="submit">
                            {
                                isLoading ? (
                                    <ClipLoader color="#ffffff" size={20} />
                                ) : (
                                    <span>{id === undefined ? 'Cadastrar' : 'Editar'}</span>
                                )
                            }
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default FormCategoria