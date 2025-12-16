import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { Monitor, Smartphone, Tablet } from "lucide-react";
import { Skeleton } from "@/components/ui/Skeleton";

const trafficData = [
    { name: 'Direct', value: 35, color: '#3b82f6' },
    { name: 'Social', value: 25, color: '#ec4899' },
    { name: 'Organic Search', value: 20, color: '#10b981' },
    { name: 'Referral', value: 15, color: '#f59e0b' },
    { name: 'Email', value: 5, color: '#8b5cf6' },
];

export function TrafficSources({ isLoading }: { isLoading?: boolean }) {
    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Traffic Sources</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[250px] w-full">
                    {isLoading ? (
                        <div className="flex items-center justify-center h-full">
                            <Skeleton className="h-48 w-48 rounded-full" />
                        </div>
                    ) : (
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={trafficData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {trafficData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend
                                    layout="vertical"
                                    verticalAlign="middle"
                                    align="right"
                                    iconType="circle"
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}

export function DeviceStats({ isLoading }: { isLoading?: boolean }) {
    const devices = [
        { name: "Desktop", icon: Monitor, value: "45%", count: "125k", color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/30" },
        { name: "Mobile", icon: Smartphone, value: "48%", count: "132k", color: "text-indigo-500", bg: "bg-indigo-100 dark:bg-indigo-900/30" },
        { name: "Tablet", icon: Tablet, value: "7%", count: "14k", color: "text-purple-500", bg: "bg-purple-100 dark:bg-purple-900/30" },
    ];

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Device Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    {isLoading ? (
                        Array(3).fill(0).map((_, i) => (
                            <div key={i} className="flex items-center gap-4">
                                <Skeleton className="h-10 w-10 rounded-xl" />
                                <div className="flex-1 space-y-2">
                                    <div className="flex justify-between">
                                        <Skeleton className="h-4 w-20" />
                                        <Skeleton className="h-4 w-8" />
                                    </div>
                                    <Skeleton className="h-2 w-full rounded-full" />
                                </div>
                            </div>
                        ))
                    ) : (
                        devices.map((device, i) => (
                            <div key={i} className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl ${device.bg}`}>
                                    <device.icon className={`h-5 w-5 ${device.color}`} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="font-medium">{device.name}</span>
                                        <span className="text-sm font-bold">{device.value}</span>
                                    </div>
                                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${device.color.replace('text-', 'bg-')}`}
                                            style={{ width: device.value }}
                                        />
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1">{device.count} sessions</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
