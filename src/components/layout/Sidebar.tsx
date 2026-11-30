import { useState } from "react";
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
                    <Link to="/website-analytics" onClick={
                        () => switchSelection("website")
                    } className={`block py-1 ${selection === "website" ? classs : ""}`}>Website Analytics</Link>
                </li>
                <li>
                    <a href="#" onClick={
                        () => switchSelection("business")
                    } className={`block py-1 ${selection === "business" ? classs : ""}`}>Business Analytics</a>
                </li>
                <li>
                    <a href="#" onClick={
                        () => switchSelection("reports")
                    } className={`block py-1 ${selection === "reports" ? classs : ""}`}>Reports</a>
                </li>
                <li className="mt-auto">
                    <a href="#"onClick={
                        () => switchSelection("settings")
                    } className={`block py-1 ${selection === "settings" ? classs : ""}`}>
                    Settings</a>
                </li>
            </ul>
        </aside>
    )
}