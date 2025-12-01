import TableGen from "./tableGen"
export default function DemandPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Zapotrzebowanie</h1>
            <TableGen headers={["Lp.", "Co", "Kto", "Orientacyjna cena", "Data zgłoszenia", "Status"]} items={[["Hełm strażacki", "Jan Kowalski", "500 PLN", "2023-01-15", "W trakcie rozpatrywania"],["Buty strażackie", "Anna Nowak", "300 PLN", "2023-02-20", "Odrzucone"],["Rękawice ochronne", "Piotr Wiśniewski", "100 PLN", "2023-03-10", "Przyjęte"]]}/>
        </div>
    )
}