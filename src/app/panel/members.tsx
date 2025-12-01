import TableGen from "./tableGen";

export default function MembersPage() {
    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold m-4 p-4 rounded-2xl bg-green-200">Członkowie: 3</h1>
                <h1 className="text-2xl font-bold m-4 p-4 rounded-2xl bg-green-200">JOT: 2</h1>
                <h1 className="text-2xl font-bold m-4 p-4 rounded-2xl bg-green-200">KPP: 2</h1>
                <h1 className="text-2xl font-bold m-4 p-4 rounded-2xl bg-green-200">Kierowca: 2</h1>
                <h1 className="text-2xl font-bold m-4 p-4 rounded-2xl bg-green-200">Dowódca: 2</h1>
            </div>
            <div>
                <h1 className="text-2xl font-bold mb-4">Lista wyjazdów</h1>
                <TableGen headers={["Lp.", "Imie", "Nazwisko", "KPP", "JOT", "Kierowca", "Dowódca", "Ilość wyjadzów"]} items={[["Jan", "Kowalski", "X", "", "X", "X", "5"], ["Jan", "Nawrocki", "X", "", "X", "", "3"], ["Krystian", "Kowalski", "X", "X", "X", "X", "2"]]}/>
            </div>
        </div>
    )
}