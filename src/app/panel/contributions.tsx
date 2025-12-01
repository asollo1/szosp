import TableGen from "./tableGen";

export default function ContributionPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Twój sprzęt</h1>
            <TableGen headers={["Lp.", "Termin", "Data opłaty", "Opłacone"]} items={[["2023-01-15", "2023-01-20", "Tak"], ["2023-02-20", "-", "Nie"], ["2023-03-10", "2023-03-15", "Tak"]]}/>
        </div>
    )
}