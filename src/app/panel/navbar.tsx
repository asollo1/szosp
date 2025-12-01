export default function Navbar() {
    return (
        <div className="w-full h-16 bg-gray-800 flex items-center px-4">
            <div className="w-1/2">
                <h1 className="text-white text-2xl font-bold">SZOSP OSP [nazwa osp]</h1>
            </div>
            <div className="w-1/2 justify-end flex">
                <button className="text-white px-4 py-2 bg-orange-600 rounded-lg hover:bg-orange-700 cursor-pointer transition mr-4">Panel główny</button>
                <button className="text-white px-4 py-2 bg-orange-600 rounded-lg hover:bg-orange-700 cursor-pointer transition mr-4">Zgłoszenia</button>
                <button className="text-white px-4 py-2 bg-orange-600 rounded-lg hover:bg-orange-700 cursor-pointer transition mr-4">Ustawienia</button>
                <button className="text-white px-4 py-2 bg-red-600 cursor-pointer rounded-lg hover:bg-red-700 transition">Wyloguj się</button>
            </div>
        </div>
    )
};