"use client";
import { Main } from "next/document";
import EquipmentPage from "./equipment"
import MainPage from "./main"
import { useState } from "react";
import IncidentsPage from "./incidents";
import ContributionPage from "./contributions";
import DemandPage from "./demand";
import MembersPage from "./members";
import MDPPage from "./mdp";
import TasksPage from "./tasks";
export default function Panel(){
    // 0 - main page
    // 1 - equipment
    // 2 - incidents
    // 3 - contributions
    // 4 - demands
    // 5 - members
    // 6 - MDP
    // 7 - settings
    const [selectedPage, setSelectedPage] = useState(0);
    var content;
    switch(selectedPage){
        case 0:
            content = <MainPage></MainPage>;
            break;
        case 1:
            content = <EquipmentPage></EquipmentPage>;
            break;
        case 2:
            content = <IncidentsPage></IncidentsPage>;
            break;
        case 3:
            content = <ContributionPage></ContributionPage>;
            break;
        case 4:
            content = <DemandPage></DemandPage>;
            break;
        case 5:
            content = <MembersPage></MembersPage>;
            break;
        case 6:
            content = <MDPPage></MDPPage>;
            break;
        case 7:
            content = <TasksPage></TasksPage>;
            break;
    }

    return(
        <div className="p-8 bg-gray-100 flex">
            <div className="w-1/4 bg-white rounded-lg shadow-md p-4 mr-8">
                <h2 className="text-2xl font-bold mb-4">Menu</h2>
                <ul className="flex flex-col text-white">
                    <button onClick={() => setSelectedPage(1)} className="my-3 p-2 rounded-lg bg-orange-500 transition cursor-pointer hover:bg-orange-600">Mój sprzęt</button>
                    <button onClick={() => setSelectedPage(2)} className="my-3 p-2 rounded-lg bg-orange-500 transition cursor-pointer hover:bg-orange-600">Wyjazdy</button>
                    <button onClick={() => setSelectedPage(3)} className="my-3 p-2 rounded-lg bg-orange-500 transition cursor-pointer hover:bg-orange-600">Składki</button>
                    <button onClick={() => setSelectedPage(4)} className="my-3 p-2 rounded-lg bg-orange-500 transition cursor-pointer hover:bg-orange-600">Zapotrzebowania</button>
                    <button onClick={() => setSelectedPage(5)} className="my-3 p-2 rounded-lg bg-orange-500 transition cursor-pointer hover:bg-orange-600">Członkowie</button>
                    <button onClick={() => setSelectedPage(6)} className="my-3 p-2 rounded-lg bg-orange-500 transition cursor-pointer hover:bg-orange-600">MDP</button>
                    <button onClick={() => setSelectedPage(7)} className="my-3 p-2 rounded-lg bg-orange-500 transition cursor-pointer hover:bg-orange-600">Zadania</button>
                </ul>
            </div>
            <div className="w-3/4 bg-white rounded-lg shadow-md p-6">
                {content}
            </div>
        </div>
    )
}