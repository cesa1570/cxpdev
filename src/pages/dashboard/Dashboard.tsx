import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { DollarSign, Users, ShoppingCart, Activity, Calendar, Plus, FileText, UserPlus } from "lucide-react";
import { Overview } from "@/components/dashboard/Overview";
import { Sparkline } from "@/components/dashboard/Sparkline";
import { TopProducts } from "@/components/dashboard/TopProducts";
import { TrafficStats } from "@/components/dashboard/TrafficStats";


export default function Dashboard() {
    const [dateKey, setDateKey] = useState(0);

    const refreshData = () => {
        setDateKey(prev => prev + 1);
    };

    const stats = [
        {
            title: "Total Revenue",
            value: "$45,231.89",
            change: "+20.1% from last month",
            icon: DollarSign,
            trendData: [40, 30, 45, 50, 60, 55, 70, 80],
            trendColor: "#10b981", // Emerald
        },
        {
            title: "Subscriptions",
            value: "+2350",
            change: "+180.1% from last month",
            icon: Users,
            trendData: [20, 30, 25, 40, 30, 50, 80, 95],
            trendColor: "#f59e0b", // Amber
        },
        {
            title: "Sales",
            value: "+12,234",
            change: "+19% from last month",
            icon: ShoppingCart,
            trendData: [60, 55, 40, 50, 60, 75, 80, 90],
            trendColor: "#3b82f6", // Blue
        },
        {
            title: "Active Now",
            value: "+573",
            change: "+201 since last hour",
            icon: Activity,
            trendData: [10, 20, 15, 30, 25, 40, 35, 50],
            trendColor: "#ec4899", // Pink
        },
    ];

    const recentSales = [
        {
            name: "Olivia Martin",
            email: "olivia.martin@email.com",
            amount: "+$1,999.00",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&q=80&fit=crop",
            fallback: "OM",
            status: "success",
            time: "2 mins ago"
        },
        {
            name: "Jackson Lee",
            email: "jackson.lee@email.com",
            amount: "+$39.00",
            avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=64&h=64&q=80&fit=crop",
            fallback: "JL",
            status: "success",
            time: "5 mins ago"
        },
        {
            name: "Isabella Nguyen",
            email: "isabella.nguyen@email.com",
            amount: "+$299.00",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&q=80&fit=crop",
            fallback: "IN",
            status: "warning",
            time: "12 mins ago"
        },
        {
            name: "William Kim",
            email: "will@email.com",
            amount: "+$99.00",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&q=80&fit=crop",
            fallback: "WK",
            status: "success",
            time: "25 mins ago"
        },
        {
            name: "Sofia Davis",
            email: "sofia.davis@email.com",
            amount: "+$39.00",
            avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=64&h=64&q=80&fit=crop",
            fallback: "SD",
            status: "warning",
            time: "1 hour ago"
        },
        {
            name: "James Wilson",
            email: "james.w@email.com",
            amount: "+$299.00",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&q=80&fit=crop",
            fallback: "JW",
            status: "success",
            time: "2 hours ago"
        },
    ];

    return (
        <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                    <p className="text-muted-foreground">Overview of your store's performance.</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <Button variant="outline" onClick={refreshData} className="hidden md:flex gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>Jan 20, 2024 - Feb 09, 2024</span>
                    </Button>
                    <Button variant="outline" size="icon">
                        <FileText className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                        <UserPlus className="h-4 w-4" />
                    </Button>
                    <Button size="sm" className="gap-2">
                        <Plus className="h-4 w-4" />
                        Create Order
                    </Button>
                </div>
            </div>

            {/* Row 1: Key Metrics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, i) => (
                    <Card key={`${stat.title}-${dateKey}`}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                                <stat.icon className="h-6 w-6 text-primary" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="flex bg- items-center justify-between">
                                <div>
                                    <div className="text-2xl font-bold">{stat.value}</div>
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                        <span className="text-emerald-600 font-medium">{stat.change.split(' ')[0]}</span>
                                        <span>{stat.change.split(' ').slice(1).join(' ')}</span>
                                    </p>
                                </div>
                                <Sparkline key={dateKey + i} data={stat.trendData} color={stat.trendColor} />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Row 2: Charts & Top Products */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                {/* Left Column: Overview Chart (Reduced Width) */}
                <Card className="col-span-4 lg:col-span-5 transition-all hover:shadow-md h-full flex flex-col">
                    <CardHeader>
                        <CardTitle>Overview</CardTitle>
                        <CardDescription>
                            Monthly revenue breakdown for the current year.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2 flex-1 min-h-[300px]">
                        <Overview key={dateKey} />
                    </CardContent>
                </Card>

                {/* Right Column: Top Products & Traffic (New) */}
                <div className="col-span-3 lg:col-span-2 space-y-4">
                    <Card className="transition-all hover:shadow-md">
                        <CardHeader>
                            <CardTitle>Top Selling</CardTitle>
                            <CardDescription>
                                Products performance.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <TopProducts />
                        </CardContent>
                    </Card>

                    <Card className="transition-all hover:shadow-md">
                        <CardHeader>
                            <CardTitle>Traffic Sources</CardTitle>
                            <CardDescription>
                                Device & Source analytics.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <TrafficStats />
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Row 3: Recent Sales (Full Width) */}
            <Card className="transition-all hover:shadow-md">
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Recent Sales</CardTitle>
                        <CardDescription>
                            You made 265 sales this month.
                        </CardDescription>
                    </div>
                    {/* Order Status Breakdown Summary */}
                    <div className="flex gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                            <span className="text-muted-foreground">Completed: </span>
                            <span className="font-bold">245</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-amber-500"></span>
                            <span className="text-muted-foreground">Pending: </span>
                            <span className="font-bold">20</span>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-1">
                        {/* Header Row (Optional for table feel) */}
                        <div className="hidden md:grid grid-cols-4 text-xs font-medium text-muted-foreground mb-2 px-2">
                            <div className="col-span-2">CUSTOMER</div>
                            <div className="text-right">AMOUNT</div>
                            <div className="text-right">STATUS</div>
                        </div>

                        {recentSales.map((sale) => (
                            <div key={sale.email} className="grid grid-cols-1 md:grid-cols-4 items-center group cursor-pointer hover:bg-muted/50 p-2 rounded-lg transition-colors -mx-2">
                                <div className="flex items-center col-span-2">
                                    <Avatar className="h-9 w-9">
                                        <AvatarImage src={sale.avatar} alt={sale.name} />
                                        <AvatarFallback>{sale.fallback}</AvatarFallback>
                                    </Avatar>
                                    <div className="ml-4 space-y-1">
                                        <p className="text-sm font-medium leading-none group-hover:text-primary transition-colors">{sale.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {sale.email}
                                        </p>
                                    </div>
                                </div>

                                <div className="ml-auto font-bold text-emerald-600 md:ml-0 md:text-right hidden md:block">
                                    {sale.amount}
                                </div>

                                <div className="ml-4 flex items-center justify-between md:ml-0 md:justify-end gap-2 mt-2 md:mt-0">
                                    <div className="font-bold text-emerald-600 md:hidden">
                                        {sale.amount}
                                    </div>
                                    <Badge variant={sale.status === 'success' ? 'success' : 'warning'}>
                                        {sale.status === 'success' ? 'Completed' : 'Pending'}
                                    </Badge>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
