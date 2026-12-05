import Header from "../components/layout/Header.tsx";
import Sidebar from "../components/layout/Sidebar.tsx";
import { useState } from "react";

type SData = {
    name: string,
    description: string,
    control: React.ReactNode,
}

export default function Settings() {
    const [menuOpen, setMenuOpen] = useState(false);
        return (
            <main className="flex min-h-screen ">
                <Sidebar isOpen={menuOpen}/>
    
                <div className="min-w-0 flex-1 bg-gray-100/60">
                    <Header onMenuClick={() => setMenuOpen(prev => !prev)} name="Settings" description=""/>
                        
                    <section className="grid grid-rows-10 gap-4 p-4">
                        <Item name="Appearance" description="" control />
                        <Item name="Date" description="" control />
                    </section>
                </div>
            </main>
        );
}

function Item({ name, description, control }: SData) {
    return(
        <div className="flex items-center col-span-1 h-15 border rounded-2xl px-2 py-1">
            <p className="font-semibold">{name}</p>
            <p>{description}</p>
            {control}
        </div>
    )
}