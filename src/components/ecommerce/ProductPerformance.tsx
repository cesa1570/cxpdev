import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { TrendingUp, AlertCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";

export function ProductPerformance() {
    const topProducts = [
        {
            id: 1,
            name: "Wireless Noise-Canceling Headphones",
            category: "Electronics",
            sold: 1234,
            revenue: "$320,840",
            growth: "+15%",
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=64&h=64&q=80&fit=crop"
        },
        {
            id: 2,
            name: "Ergonomic Office Chair",
            category: "Furniture",
            sold: 850,
            revenue: "$127,500",
            growth: "+8.2%",
            image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=64&h=64&q=80&fit=crop"
        },
        {
            id: 3,
            name: "Smartphone 15 Pro Max",
            category: "Electronics",
            sold: 432,
            revenue: "$518,400",
            growth: "+24%",
            image: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=64&h=64&q=80&fit=crop"
        }
    ];

    const lowStock = [
        { id: 101, name: "Mechanical Keyboard (Blue Switch)", remaining: 5, status: 'critical' },
        { id: 102, name: "USBC Hub 7-in-1", remaining: 12, status: 'low' },
        { id: 103, name: "Smart Watch Strap (Leather)", remaining: 8, status: 'low' },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
            <Card className="h-full">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-emerald-500" />
                        Top Performing Products
                    </CardTitle>
                    <CardDescription>Top 3 products by revenue this month</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        {topProducts.map((product) => (
                            <div key={product.id} className="flex items-center gap-4">
                                <Avatar className="h-12 w-12 rounded-lg">
                                    <AvatarImage src={product.image} alt={product.name} />
                                    <AvatarFallback>PD</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 space-y-1">
                                    <p className="text-sm font-medium leading-none">{product.name}</p>
                                    <p className="text-xs text-muted-foreground">{product.category}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold">{product.revenue}</p>
                                    <p className="text-xs text-emerald-600 font-medium">{product.growth}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Card className="h-full border-l-4 border-l-amber-500">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-amber-600">
                        <AlertCircle className="h-5 w-5" />
                        Low Stock Alert
                    </CardTitle>
                    <CardDescription>Action needed for these items</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {lowStock.map((item) => (
                            <div key={item.id} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
                                <div>
                                    <p className="text-sm font-medium">{item.name}</p>
                                    <p className="text-xs text-muted-foreground">SKU: {item.id}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-bold text-foreground">{item.remaining} left</span>
                                    <Badge variant={item.status === 'critical' ? 'destructive' : 'warning'}>
                                        {item.status === 'critical' ? 'Out Soon' : 'Low Stock'}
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
