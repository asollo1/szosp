import TableGen from "./tableGen";

export default function MDPPage() {
    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold m-4 p-4 rounded-2xl bg-green-200">Liczba członków: 24</h1>
                <button className="text-2xl font-bold m-4 p-4 rounded-2xl bg-orange-200 cursor-pointer transition hover:bg-orange-300">Członkowie</button>
                <button className="text-2xl font-bold m-4 p-4 rounded-2xl bg-orange-200 cursor-pointer transition hover:bg-orange-300">Dodaj zbiurkę</button>
            </div>
            <h1 className="text-2xl font-bold mb-4">Zbiórki</h1>
            <TableGen headers={["Lp.", "Termin", "Temat", "Obecnych", "Edytuj"]} items={[["2023-01-15", "2023-01-20", "Tak"], ["2023-02-20", "-", "Nie"], ["2023-03-10", "2023-03-15", "Tak"]]}/>
        </div>
    )
}