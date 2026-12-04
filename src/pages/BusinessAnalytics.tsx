import Header from "../components/layout/Header.tsx";
import Sidebar from "../components/layout/Sidebar.tsx";
import { useState } from "react";
import TrafficSourcesChart from "../components/ui/TrafficSourcesChart.tsx";
import { businessMetrics } from "../data/mock.ts";
import Card from "../components/ui/MetricCard.tsx";
import RevenueChart from "../components/ui/RevenueChart.tsx";

export default function BusinessAnalytics() {
    const [menuOpen, setMenuOpen] = useState(false);
        return (
            <main className="flex min-h-screen ">
                <Sidebar isOpen={menuOpen}/>
    
                <div className="min-w-0 flex-1 bg-gray-100/60">
                    <Header onMenuClick={() => setMenuOpen(prev => !prev)} name="Business Analytics" description=""/>
                        
                    <section className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 xl:grid-cols-4">
                        {businessMetrics.map((metric) => (
                            <Card key={metric.title} {...metric} />
                        ))}
                        <div className="col-span-full mt-8 xl:col-span-3">
                            <RevenueChart />
                        </div>
                        <div className="col-span-full mt-8 xl:col-span-1">
                            <TrafficSourcesChart />
                        </div>
                    </section>
                </div>
            </main>
        );
}