import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { Users, UserPlus, UserCheck } from "lucide-react";

const data = [
    { name: 'New Customers', value: 45, color: '#3b82f6' },
    { name: 'Returning', value: 55, color: '#f59e0b' },
];

export function CustomerInsights() {
    return (
        <Card className="h-full flex flex-col">
            <CardHeader>
                <CardTitle>Customer Insights</CardTitle>
                <CardDescription>Retention & Lifetime Value</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between">
                <div className="flex items-center justify-center gap-8 mb-6">
                    <div className="text-center">
                        <div className="h-10 w-10 mx-auto bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-2">
                            <UserPlus className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="text-2xl font-bold">1,204</div>
                        <div className="text-xs text-muted-foreground">New</div>
                    </div>
                    <div className="text-center">
                        <div className="h-10 w-10 mx-auto bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mb-2">
                            <UserCheck className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                        </div>
                        <div className="text-2xl font-bold">892</div>
                        <div className="text-xs text-muted-foreground">Returning</div>
                    </div>
                </div>

                <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="mt-6 pt-6 border-t">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm font-medium">Avg Lifetime Value (CLV)</span>
                        </div>
                        <span className="font-bold text-lg">$342.50</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
