import { Link } from "react-router-dom"

function Home() {
    return (
        <>
            <div className="bg-[#1B1C21] py-10">
                <div className="max-w-7xl mx-auto">
                    <div className="relative bg-[url('https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1920&h=1080&fit=crop')] bg-cover bg-center h-[60vh] w-full rounded-2xl overflow-hidden">
                        <div className="absolute inset-0 bg-linear-to-t from-[#1B1C21] via-[#1B1C21]/50 to-transparent"></div>
                        <div className="relative z-10 flex flex-col justify-end items-start h-full p-12">
                            <h1 className="text-white font-bold text-6xl mb-4">Seja Bem-vindo(a)!</h1>
                            <p className="text-gray-300 font-semibold text-2xl max-w-2xl mb-6">Encontre os melhores jogos para todas as plataformas</p>
                            <button className="text-white font-bold bg-[#A02CFF] inline-flex items-center gap-2 rounded-lg text-sm cursor-pointer transition-all duration-200 no-underline hover:bg-purple-400 px-8 py-3">
                                Explorar Jogos
                            </button>
                        </div>
                    </div>

                    <div className="mt-16 flex items-center justify-between">
                        <div>
                            <h1 className="text-white font-bold text-4xl">Jogos em Destaque</h1>
                            <p className="text-gray-300 font-semibold text-2xl mt-3">Veja nossa seleção exclusiva de jogos imperdíveis</p>
                        </div>
                        <Link to='/cadastrarcategoria' className='hover:underline'>
                            <button className="text-white font-bold bg-[#A02CFF] inline-flex items-center gap-2 rounded-lg text-sm cursor-pointer transition-all duration-200 no-underline hover:bg-purple-800 px-6 py-3">
                                Adicionar Jogo
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home