import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Package, AlertTriangle, DollarSign, TrendingUp } from "lucide-react";

export function InventoryStats() {
    const stats = [
        {
            title: "Total Inventory Value",
            value: "$45,231.89",
            change: "+20.1% from last month",
            icon: DollarSign,
            color: "text-emerald-500",
            bg: "bg-emerald-100 dark:bg-emerald-900/20"
        },
        {
            title: "Low Stock Items",
            value: "12",
            change: "+2 new alerts today",
            icon: AlertTriangle,
            color: "text-amber-500",
            bg: "bg-amber-100 dark:bg-amber-900/20"
        },
        {
            title: "Total Products",
            value: "1,203",
            change: "+45 new SKUs this week",
            icon: Package,
            color: "text-blue-500",
            bg: "bg-blue-100 dark:bg-blue-900/20"
        },
        {
            title: "Daily Sales",
            value: "$2,405",
            change: "+12% vs yesterday",
            icon: TrendingUp,
            color: "text-purple-500",
            bg: "bg-purple-100 dark:bg-purple-900/20"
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
                        <div className={`p-2 rounded-lg ${stat.bg}`}>
                            <stat.icon className={`h-4 w-4 ${stat.color}`} />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
