import { revenueData } from "../../data/mock";
import {
    LineChart,
    XAxis,
    YAxis,
    Line,
    ResponsiveContainer,
    Tooltip,
    CartesianGrid
} from "recharts";

const formatCurrency = (value: number | string | undefined) =>
    `${localStorage.getItem('currency')}${Number(value ?? 0).toLocaleString("en-IN")}`;

export default function RevenueChart() {
    return (
        <div >
            <h3 className="font-bold mt-4 text-xl">
                Revenue Overview
            </h3>
            <ResponsiveContainer width="100%" height={300} className="mt-10 bg-white shadow-[2px_2px_8px_rgba(0,0,0,0.08)] rounded-xl relative z-10">
                <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day"/>
                    <YAxis tickFormatter={formatCurrency}/>
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="#2563eb"
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 5 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}