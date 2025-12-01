import TableGen from "./tableGen";

export default function MDPPage() {
    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold m-4 p-4 rounded-2xl bg-green-200">Aktywne zadania: 12</h1>
                <button className="text-2xl font-bold m-4 p-4 rounded-2xl bg-orange-200 cursor-pointer transition hover:bg-orange-300">Dodaj zadanie</button>
            </div>
            <h1 className="text-2xl font-bold mb-4">Zadania</h1>
            <TableGen headers={["Lp.", "Data zgłoszenia", "Tytuł", "Zrealizowane", "Szczegóły"]} items={[["2023-01-15", "Cieknąca pompa", "Tak"], ["2023-02-20", "Wymiana mostów w starze", "Nie"], ["2023-03-10", "Naprawa światła w garażu", "Tak"]]}/>
        </div>
    )
}