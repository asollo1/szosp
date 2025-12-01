import TableGen from "./tableGen";

export default function IncidentsPage() {
    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold m-4 p-4 rounded-2xl bg-green-200">Wyjazdów ogólnie: 3</h1>
                <h1 className="text-2xl font-bold m-4 p-4 rounded-2xl bg-green-200">Twoje wyjazdy: 2</h1>
                <button className="text-2xl font-bold m-4 p-4 rounded-2xl bg-orange-200 cursor-pointer transition hover:bg-orange-300">Dodaj wyjazd</button>
            </div>
            <div>
                <h1 className="text-2xl font-bold mb-4">Lista wyjazdów</h1>
                <TableGen headers={["Lp.", "Data", "Rodzaj", "Miejsce", "Ilość godzin", "Ilość osób", "Uczestinctwo"]} items={[["2023-01-15", "Pożar", "Warszawa", "5", "5", "Tak"],["2023-02-20", "Wypadek", "Kraków", "5", "3", "Nie"],["2023-03-10", "Powódź", "Gdańsk", "5", "4", "Tak"]]}/>
            </div>
        </div>
    )
}