import { useState, useEffect } from "react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Button } from "@/components/ui/Button";

const dataRevenue = [
    { name: "Jan", total: 4500 },
    { name: "Feb", total: 3200 },
    { name: "Mar", total: 6000 },
    { name: "Apr", total: 4000 },
    { name: "May", total: 2000 },
    { name: "Jun", total: 5500 },
    { name: "Jul", total: 3800 },
    { name: "Aug", total: 4900 },
    { name: "Sep", total: 4100 },
    { name: "Oct", total: 2800 },
    { name: "Nov", total: 5200 },
    { name: "Dec", total: 6800 },
];

const dataSales = [
    { name: "Jan", total: 120 },
    { name: "Feb", total: 154 },
    { name: "Mar", total: 230 },
    { name: "Apr", total: 100 },
    { name: "May", total: 80 },
    { name: "Jun", total: 210 },
    { name: "Jul", total: 140 },
    { name: "Aug", total: 190 },
    { name: "Sep", total: 170 },
    { name: "Oct", total: 110 },
    { name: "Nov", total: 200 },
    { name: "Dec", total: 280 },
];

export function Overview() {
    const [metric, setMetric] = useState<"revenue" | "sales">("revenue");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Mock loading delay
        const timer = setTimeout(() => setIsLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    const currentData = metric === "revenue" ? dataRevenue : dataSales;
    const barColor = metric === "revenue" ? "fill-primary" : "fill-sky-500";

    if (isLoading) {
        return (
            <div className="h-[350px] w-full flex items-center justify-center bg-muted/10 rounded-lg animate-pulse">
                <div className="text-muted-foreground text-sm">Loading chart data...</div>
            </div>
        );
    }

    if (currentData.length === 0) {
        return (
            <div className="h-[350px] w-full flex items-center justify-center bg-muted/10 rounded-lg">
                <div className="text-muted-foreground text-sm">No data available for this period.</div>
            </div>
        )
    }

    return (
        <div className="space-y-4 h-full flex flex-col">
            <div className="flex items-center justify-end space-x-2 shrink-0">
                <Button
                    size="sm"
                    variant={metric === "revenue" ? "secondary" : "ghost"}
                    onClick={() => setMetric("revenue")}
                    className="text-xs h-8"
                >
                    Revenue
                </Button>
                <Button
                    size="sm"
                    variant={metric === "sales" ? "secondary" : "ghost"}
                    onClick={() => setMetric("sales")}
                    className="text-xs h-8"
                >
                    Sales
                </Button>
            </div>

            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={currentData}>
                        <XAxis
                            dataKey="name"
                            stroke="#888888"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            stroke="#888888"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => metric === 'revenue' ? `$${value}` : `${value}`}
                        />
                        <Tooltip
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            formatter={(value: number) => [metric === 'revenue' ? `$${value}` : value, metric === 'revenue' ? 'Revenue' : 'Sales']}
                        />
                        <Bar dataKey="total" fill="currentColor" radius={[4, 4, 0, 0]} className={barColor} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
