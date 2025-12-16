import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Bar, CartesianGrid, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, ComposedChart } from "recharts";

const data = [
    { name: 'Mon', revenue: 4000, orders: 240, amt: 2400 },
    { name: 'Tue', revenue: 3000, orders: 139, amt: 2210 },
    { name: 'Wed', revenue: 2000, orders: 980, amt: 2290 },
    { name: 'Thu', revenue: 2780, orders: 390, amt: 2000 },
    { name: 'Fri', revenue: 1890, orders: 480, amt: 2181 },
    { name: 'Sat', revenue: 2390, orders: 380, amt: 2500 },
    { name: 'Sun', revenue: 3490, orders: 430, amt: 2100 },
];

export function RevenueChart() {
    const [metric, setMetric] = useState<'revenue' | 'orders'>('revenue');
    const [period, setPeriod] = useState('7D');

    return (
        <Card className="col-span-4 lg:col-span-4 h-full flex flex-col">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 space-y-2 sm:space-y-0">
                <div>
                    <CardTitle>Performance</CardTitle>
                    <CardDescription>
                        Compare value vs previous period
                    </CardDescription>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    {/* Period Toggle */}
                    <div className="flex items-center bg-muted/50 rounded-lg p-1">
                        {['Today', '7D', '30D', 'Custom'].map((p) => (
                            <button
                                key={p}
                                onClick={() => setPeriod(p)}
                                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${period === p
                                    ? 'bg-background shadow-sm text-foreground'
                                    : 'text-muted-foreground hover:text-foreground'
                                    }`}
                            >
                                {p}
                            </button>
                        ))}
                    </div>

                    {/* Metric Toggle */}
                    <div className="flex items-center bg-muted/50 rounded-lg p-1">
                        <button
                            onClick={() => setMetric('revenue')}
                            className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${metric === 'revenue'
                                ? 'bg-background shadow-sm text-primary'
                                : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            Revenue
                        </button>
                        <button
                            onClick={() => setMetric('orders')}
                            className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${metric === 'orders'
                                ? 'bg-background shadow-sm text-blue-500'
                                : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            Orders
                        </button>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-1 min-h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.3} />
                        <XAxis
                            dataKey="name"
                            stroke="#888888"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            dy={10}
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
                        />
                        <Legend wrapperStyle={{ paddingTop: '20px' }} />

                        {metric === 'revenue' ? (
                            <>
                                <Bar dataKey="revenue" name="Revenue" fill="url(#colorRevenue)" radius={[4, 4, 0, 0]} barSize={40} stroke="#10b981" strokeOpacity={0.5} />
                                <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} dot={{ r: 4, strokeWidth: 0, fill: '#10b981' }} activeDot={{ r: 6 }} />
                            </>
                        ) : (
                            <>
                                <Bar dataKey="orders" name="Orders" fill="url(#colorOrders)" radius={[4, 4, 0, 0]} barSize={40} stroke="#3b82f6" strokeOpacity={0.5} />
                                <Line type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4, strokeWidth: 0, fill: '#3b82f6' }} activeDot={{ r: 6 }} />
                            </>
                        )}

                    </ComposedChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
