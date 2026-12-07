import {
    LineChart,
    XAxis,
    YAxis,
    Line,
    ResponsiveContainer,
    Tooltip,
    CartesianGrid
} from "recharts";

type ChartItems = {
    heading: string,
    dataf: Record<string, unknown>[],
    datakeyx: string,
    datakeyline: string,
}

export default function CustomLineChart({heading, dataf, datakeyx, datakeyline}: ChartItems) {
    return (
        <div >
            <h3 className="font-bold mt-4 text-xl">
                {heading}
            </h3>
            <ResponsiveContainer width="100%" height={300} className="mt-10 bg-white shadow-[2px_2px_8px_rgba(0,0,0,0.08)] rounded-xl relative z-10">
                <LineChart data={dataf}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey={datakeyx}/>
                    <YAxis/>
                    <Tooltip/>
                    <Line
                        type="monotone"
                        dataKey={datakeyline}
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