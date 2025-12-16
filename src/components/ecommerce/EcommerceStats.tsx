import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Sparkline } from "@/components/dashboard/Sparkline";
import { ShoppingCart, CreditCard, Package, Users, TrendingUp, TrendingDown } from "lucide-react";

export function EcommerceStats() {
    const stats = [
        {
            title: "Total Revenue",
            value: "$124,592",
            change: "+12.5%",
            trend: "up",
            icon: CreditCard,
            color: "#10b981", // Emerald
            data: [45, 52, 38, 24, 33, 26, 21, 20, 6, 8, 15, 10] // Mock sparkline
        },
        {
            title: "Orders",
            value: "25,321",
            change: "+5.2%",
            trend: "up",
            icon: ShoppingCart,
            color: "#3b82f6", // Blue
            data: [10, 15, 12, 20, 25, 22, 30, 35, 32, 40, 38, 45]
        },
        {
            title: "Conversion Rate",
            value: "3.24%",
            change: "-1.1%",
            trend: "down",
            icon: Users,
            color: "#f59e0b", // Amber
            data: [3.5, 3.4, 3.6, 3.2, 3.1, 3.3, 3.0, 3.2, 3.1, 2.9, 3.2, 3.24]
        },
        {
            title: "Avg Order Value",
            value: "$84.30",
            change: "+8.4%",
            trend: "up",
            icon: Package,
            color: "#ec4899", // Pink
            data: [75, 78, 80, 82, 81, 85, 84, 86, 88, 83, 85, 84]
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
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center bg-opacity-10`} style={{ backgroundColor: `${stat.color}1a` }}>
                            <stat.icon className="h-4 w-4" style={{ color: stat.color }} />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-end justify-between">
                            <div>
                                <div className="text-2xl font-bold">{stat.value}</div>
                                <div className="flex items-center gap-1 mt-1 text-xs">
                                    {stat.trend === 'up' ?
                                        <TrendingUp className="h-3 w-3 text-emerald-500" /> :
                                        <TrendingDown className="h-3 w-3 text-red-500" />
                                    }
                                    <span className={stat.trend === 'up' ? "text-emerald-500 font-medium" : "text-red-500 font-medium"}>
                                        {stat.change}
                                    </span>
                                    <span className="text-muted-foreground">vs prev</span>
                                </div>
                            </div>
                            <div className="w-[80px] h-[40px]">
                                <Sparkline data={stat.data} color={stat.color} />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
