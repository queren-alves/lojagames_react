import { ShoppingCartSimpleIcon, UserIcon } from "@phosphor-icons/react";
import { Link} from "react-router-dom"

function Navbar() {
    return (
        <>
            <div className=" h-16 w-full flex bg-[linear-gradient(145deg,hsl(268,80%,50%),hsl(320,75%,50%))] text-white sticky top-0 z-50">
                <div className="container flex justify-around items-center text-lg">
                    <div className="flex items-center gap-8">
                        <Link to="/home" className="text-2xl font-bold">GameStore</Link>
                        </div>
                        <div className="flex items-center gap-8">
                        <Link to="/home" className="hover:underline">Início</Link>
                        <Link to='/categorias' className='hover:underline'>Categorias</Link>
                        <Link to='/jogos' className='hover:underline'>Jogos</Link>
                    </div>
                    <div className="flex items-center gap-8">
                        <a href=""><ShoppingCartSimpleIcon size={24} /></a>
                        <a href=""><UserIcon size={24} /></a>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar