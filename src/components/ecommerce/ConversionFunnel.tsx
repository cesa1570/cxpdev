import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";

const data = [
    { name: 'Sessions', value: 12500, fill: '#3b82f6' },
    { name: 'View Product', value: 8400, fill: '#60a5fa' },
    { name: 'Add to Cart', value: 3200, fill: '#93c5fd' },
    { name: 'Checkout', value: 1800, fill: '#bfdbfe' },
    { name: 'Purchase', value: 950, fill: '#10b981' },
];

export function ConversionFunnel() {
    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Conversion Funnel</CardTitle>
                <CardDescription>Session to Purchase flow</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart layout="vertical" data={data} margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12 }} />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                        return (
                                            <div className="bg-popover p-2 border rounded shadow-sm text-sm">
                                                <p className="font-semibold">{payload[0].payload.name}</p>
                                                <p>{payload[0].value?.toLocaleString()} Users</p>
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Bar dataKey="value" barSize={30} radius={[0, 4, 4, 0]}>
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="mt-4 grid grid-cols-5 gap-2 text-center text-xs text-muted-foreground">
                    <div>
                        <div className="font-bold text-foreground">100%</div>
                        <div>Sessions</div>
                    </div>
                    <div>
                        <div className="font-bold text-foreground">67%</div>
                        <div>View</div>
                    </div>
                    <div>
                        <div className="font-bold text-foreground">25%</div>
                        <div>Cart</div>
                    </div>
                    <div>
                        <div className="font-bold text-foreground">14%</div>
                        <div>Checkout</div>
                    </div>
                    <div>
                        <div className="font-bold text-emerald-600">7.6%</div>
                        <div>Purchase</div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
