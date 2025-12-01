export default function Item(props: {id: number, itemName: string, itemID: string}) {
    return(
        <tr>
            <td className="py-2 px-4 border-b text-center">{props.id}</td>
            <td className="py-2 px-4 border-b">{props.itemName}</td>
            <td className="py-2 px-4 border-b text-center">{props.itemID}</td>
        </tr>
    )
}