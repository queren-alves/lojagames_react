
import { useEffect, useState } from "react";
import { buscar } from "../../../services/Service";
import { SyncLoader } from "react-spinners";
import type Categoria from "../../../models/Categoria";
import CardCategoria from "../cardcategoria/CardCategoria";
import { Link } from "react-router-dom";

function ListaCategorias() {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [categorias, setCategorias] = useState<Categoria[]>([]);

    useEffect(() => {
        buscarCategorias();
    }, [categorias.length]);

    async function buscarCategorias() {
        try {
            setIsLoading(true);
            await buscar('/categorias', setCategorias)
        } catch (error: any) {
            alert("Erro ao consultar categorias.")
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            {
                isLoading && (
                    <div className="flex justify-center w-full py-8">
                        <SyncLoader
                            color="#312e81"
                            size={32}
                        />
                    </div>
                )
            }

            <div className="w-full flex justify-center py-8">
                <div className="container flex flex-col">
                    <div className="flex items-start justify-between w-full mb-10">
                        <div>
                            <h1 className="text-white font-bold text-4xl">Categorias</h1>
                            <p className="text-gray-400 text-2xl mt-2">Gerencie as categorias dos seus jogos</p>
                        </div>
                        <Link to="/cadastrarcategoria" className="bg-[#A02CFF] hover:bg-purple-800 text-white font-semibold py-1 px-3 rounded-lg flex items-center gap-2">
                            <span className="text-xl font-bold">+</span> Adicionar Categoria
                        </Link>
                    </div>

                    {
                        (!isLoading && categorias.length === 0) && (
                            <span className="text-3xl text-center my-8">Nenhuma Categoria foi encontrada.</span>
                        )
                    }

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {categorias.map((categoria) => (
                            <CardCategoria key={categoria.id} categoria={categoria} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default ListaCategorias