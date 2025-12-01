import Navbar from "./navbar";
import Panel from "./panel";
export default function PanelPage() {
    return (
        <div className="text-black min-h-screen bg-gray-200">
            <Navbar></Navbar>
            <Panel></Panel>
        </div>
    )
}