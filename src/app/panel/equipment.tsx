import Item from "./item"
import TableGen from "./tableGen"
export default function EquipmentPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Twój sprzęt</h1>
            <TableGen headers={["Lp.", "Nazwa", "ID"]} items={[["Hełm strażacki", "HS12345"],["Rękawice ochronne","RO67890"],["Buty strażackie","BS54321"]]}/>
        </div>
    )
}