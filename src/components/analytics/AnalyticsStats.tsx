import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ArrowUpRight, ArrowDownRight, Users, Clock, MousePointerClick, Activity } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area } from "recharts";

const sparklineData1 = [10, 15, 12, 20, 18, 25, 22, 30, 28, 35, 32, 40];
const sparklineData2 = [40, 35, 38, 30, 32, 25, 28, 20, 22, 15, 18, 10];
const sparklineData3 = [15, 20, 18, 25, 22, 30, 28, 35, 32, 40, 38, 45];

function Sparkline({ data, color }: { data: number[], color: string }) {
    const chartData = data.map((val, i) => ({ i, val }));
    return (
        <div className="h-[40px] w-[80px]">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                    <defs>
                        <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={color} stopOpacity={0.4} />
                            <stop offset="100%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <Area
                        type="monotone"
                        dataKey="val"
                        stroke={color}
                        fill={`url(#gradient-${color})`}
                        strokeWidth={2}
                        dot={false}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}

export function AnalyticsStats() {
    const stats = [
        {
            title: "Total Users",
            value: "254.2k",
            change: "+12.5%",
            trend: "up",
            icon: Users,
            color: "#3b82f6",
            data: sparklineData1
        },
        {
            title: "Bounce Rate",
            value: "42.3%",
            change: "-5.4%",
            trend: "down", // Good for bounce rate
            icon: Activity,
            color: "#10b981", // Green because down is good for bounce rate? Actually let's just use color logic
            data: sparklineData2
        },
        {
            title: "Avg. Session",
            value: "4m 12s",
            change: "+8.2%",
            trend: "up",
            icon: Clock,
            color: "#8b5cf6",
            data: sparklineData3
        },
        {
            title: "Click Rate",
            value: "15.8%",
            change: "+3.1%",
            trend: "up",
            icon: MousePointerClick,
            color: "#f59e0b",
            data: sparklineData1
        }
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
                <Card key={i}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            {stat.title}
                        </CardTitle>
                        <stat.icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-end justify-between">
                            <div>
                                <div className="text-2xl font-bold">{stat.value}</div>
                                <div className="flex items-center gap-1 mt-1 text-xs">
                                    {stat.trend === 'up' ? (
                                        <ArrowUpRight className="h-3 w-3 text-emerald-500" />
                                    ) : (
                                        <ArrowDownRight className="h-3 w-3 text-emerald-500" />
                                    )}
                                    {/* Logic: if trend is down but it's bounce rate, maybe green? Simple logic for now */}
                                    <span className="text-emerald-500 font-medium">
                                        {stat.change}
                                    </span>
                                    <span className="text-muted-foreground">vs last month</span>
                                </div>
                            </div>
                            <Sparkline data={stat.data} color={stat.color} />
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
