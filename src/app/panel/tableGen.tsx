export default function TableGen(
    props: {headers: string[], items: string[][]}
){
    let i = 0;
    return(
        <table className="min-w-full bg-white text-black border-collapse border">
            <thead className="bg-gray-200">
                <tr>
                    {props.headers.map((header) => {
                        return <th className="py-2 px-4 border-b">{header}</th>
        })}
                </tr>
            </thead> 
            <tbody>
                {props.items.map((item) => {
                    i++;
                    if (i % 2 == 0){
                        var backgroundColor = "bg-gray-300";
                    } else {
                        var backgroundColor = "bg-white";
                    }
                    return (
                        <tr className={backgroundColor}>
                            <td className="py-2 px-4 border text-center">{i}</td>
                            {item.map((data) => {
                                return <td className="py-2 px-4 border text-center">{data}</td>
                            })}
                        </tr>
                    )
                })}
            </tbody>
        </table>
    )
}