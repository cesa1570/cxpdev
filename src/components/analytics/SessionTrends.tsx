import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { Skeleton } from "@/components/ui/Skeleton";
import { AlertCircle } from "lucide-react";

const data = [
    { time: "00:00", sessions: 120 },
    { time: "01:00", sessions: 132 },
    // ... (abbreviated data for brevity in logic)
    { time: "12:00", sessions: 1250 },
    { time: "23:00", sessions: 1500 },
];

// Mock data generator for different periods
const generateData = (period: string) => {
    // Basic logic to use period variable and mute linter
    const variance = period === '7d' ? 0.8 : period === '30d' ? 1.2 : 1;
    return data.map(d => ({
        ...d,
        sessions: Math.floor(Math.random() * 2000 * variance)
    }));
};

interface SessionTrendsProps {
    isLoading?: boolean;
    period?: string;
}

export function SessionTrends({ isLoading, period = "24h" }: SessionTrendsProps) {
    const chartData = generateData(period);
    const isError = false; // Mock error state

    return (
        <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
                <div>
                    <CardTitle>Session Trends</CardTitle>
                    <CardDescription>User activity over {period}</CardDescription>
                </div>
                {/* Internal toggle removed, now controlled by parent */}
            </CardHeader>
            <CardContent>
                <div className="h-[350px] w-full">
                    {isLoading ? (
                        <Skeleton className="w-full h-full rounded-xl" />
                    ) : isError ? (
                        <div className="h-full flex flex-col items-center justify-center text-muted-foreground p-4 text-center border rounded-xl border-dashed">
                            <AlertCircle className="h-10 w-10 mb-2 opacity-50" />
                            <p>Unable to load data.</p>
                            <p className="text-xs">Please try refreshing the page.</p>
                        </div>
                    ) : (
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" className="dark:stroke-neutral-800" />
                                <XAxis
                                    dataKey="time"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#888888', fontSize: 12 }}
                                    dy={10}
                                    tickFormatter={(val, i) => i % 3 === 0 ? val : ''}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#888888', fontSize: 12 }}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                    cursor={{ stroke: '#3b82f6', strokeWidth: 1, strokeDasharray: '4 4' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="sessions"
                                    stroke="#3b82f6"
                                    strokeWidth={2}
                                    fillOpacity={1}
                                    fill="url(#colorSessions)"
                                    activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2, fill: '#fff' }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
