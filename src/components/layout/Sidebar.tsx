import { useState } from "react";
import { NavLink } from "react-router";
import { Link } from "react-router";

type SidebarProps = {
    isOpen: boolean;
};

type switchStatus = "overview" | "website" | "business" | "reports" | "settings";

const classs = "bg-blue-50 w-full transition-all rounded-xl text-blue-600";

export default function Sidebar({isOpen}: SidebarProps) {
    const [selection, switchSelection] = useState<switchStatus>("overview");
    return (
        <aside className={`fixed inset-y-0 left-0 z-40 flex w-56 shrink-0 flex-col shadow-[0px_2px_15px_rgba(0,0,0,0.08)] bg-white p-4 transition-transform duration-200 md:static md:translate-x-0 ${
    isOpen ? "translate-x-0" : "-translate-x-full"
}`}>
            <h1 className="font-bold text-2xl text-blue-700 mb-8">Ether Analytics</h1>
            <ul className="flex-1 flex flex-col gap-6">
                <li>
                    <a href="#" onClick={
                        () => switchSelection("overview")
                       } className={`block py-1 ${selection === "overview" ? classs : ""}`}>Overview</a>
                </li>
                <li>
                    <NavLink to="/website-analytics" className={({isActive}) => 
                        `block py-1 ${isActive ? classs : ""}`}>WebsiteAnalytics
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/business-analytics" className={({isActive}) => 
                        `block py-1 ${isActive ? classs : ""}`}>BusinessAnalytics
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/reports" className={({isActive}) => 
                        `block py-1 ${isActive ? classs : ""}`}>Reports
                    </NavLink>
                </li>
                <li className="mt-auto">
                    <NavLink to="/settings" className={({isActive}) => 
                        `block py-1 ${isActive ? classs : ""}`}>Settings
                    </NavLink>
                </li>
            </ul>
        </aside>
    )
}