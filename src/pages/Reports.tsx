import { useState } from "react";
import Header from "../components/layout/Header.tsx";
import Sidebar from "../components/layout/Sidebar.tsx";
import RevenueChart from "../components/ui/RevenueChart.tsx";
import OrdersChart from "../components/ui/OrdersChart.tsx";
import TrafficSourcesChart from "../components/ui/TrafficSourcesChart.tsx";
import VisitorChart from "../components/ui/VisitorChart.tsx";

export default function Reports() {
    const [menuOpen, setMenuOpen] = useState(false);

    const downloadReport = () => {
        const report = [
            ["Report", "Value"],
            ["Period", "Last 1 week"],
            ["Website visitors", "12,590"],
            ["Total revenue", "₹2,45,000"],
            ["Total orders", "384"],
            ["New customers", "126"],
        ];
        const csv = report.map((row) => row.join(",")).join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "ether-analytics-report.csv";
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <main className="flex min-h-screen">
            <Sidebar isOpen={menuOpen} />

            <div className="min-w-0 flex-1 bg-gray-100/60">
                <Header
                    onMenuClick={() => setMenuOpen((previous) => !previous)}
                    name="Reports"
                    description="A complete summary of your recent performance"
                />

                <section className="px-4 pb-8">
                    <div>
                        <h2 className="text-xl font-bold">Revenue & Orders</h2>
                        <div className="grid grid-cols-1 gap-4 mt-2 xl:grid-cols-2">
                            <div className="min-w-0">
                                <RevenueChart />
                            </div>
                            <div className="min-w-0">
                                <OrdersChart />
                            </div>
                        </div>
                    </div>

                    <div className="mt-8">
                        <h2 className="text-xl font-bold">Audience Insights</h2>
                        <div className="grid grid-cols-1 gap-4 mt-2 xl:grid-cols-3">
                            <div className="min-w-0 xl:col-span-2">
                                <VisitorChart />
                            </div>
                            <div className="min-w-0 mt-4 rounded-xl bg-white shadow-[2px_2px_8px_rgba(0,0,0,0.08)]">
                                <TrafficSourcesChart />
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-[1px_2px_6px_rgba(0,0,0,0.08)] sm:flex-row sm:items-center sm:justify-between">
                        <div className="max-w-2xl">
                            <h2 className="mb-2 text-xl font-bold">Report summary</h2>
                            <p className="text-gray-600">
                                This report combines revenue, order, visitor, and traffic-source data
                                to highlight the strongest areas of growth. Use it to compare trends,
                                identify opportunities, and plan the next reporting period.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={downloadReport}
                            className="shrink-0 rounded-xl bg-blue-600 px-4 py-2.5 font-semibold text-white shadow-[0px_2px_6px_rgba(37,99,235,0.25)] transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                        >
                            Download report
                        </button>
                    </div>
                </section>
            </div>
        </main>
    );
}
