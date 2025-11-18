function Footer() {

    let data = new Date().getFullYear()

    return (
        <>
            <div className="flex justify-center bg-[#26272F] border border-[#353743] text-gray-400">
                <div className="container flex flex-col items-center py-4">
                    <p className="text-lg">© {data} GameStore. Todos os direitos reservados.</p>
                </div>
            </div>
        </>
    )
}

export default Footer