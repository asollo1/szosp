export default function MainPage() {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Panel główny</h2>
            <p>Witamy w panelu zarządzania SZOSP OSP!</p>
            <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="bg-blue-100 p-4 rounded-lg shadow"> Liczba wyjazdów: 42</div>
                <div className="bg-green-100 p-4 rounded-lg shadow"> Członkowie JOT: 15</div>
                <div className="bg-yellow-100 p-4 rounded-lg shadow"> Twoje wyjazdzy: 10 </div>
            </div>
        </div>
    )
}