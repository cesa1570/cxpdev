import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/Avatar";

export function RecentTransactions() {
    const transactions = [
        { id: "TX-9012", user: "Walk-in Customer", amount: "$129.00", time: "2 mins ago", status: "Completed" },
        { id: "TX-9011", user: "John Doe", amount: "$45.50", time: "15 mins ago", status: "Completed" },
        { id: "TX-9010", user: "Jane Smith", amount: "$1,200.00", time: "1 hour ago", status: "Pending" },
        { id: "TX-9009", user: "Walk-in Customer", amount: "$12.00", time: "2 hours ago", status: "Completed" },
        { id: "TX-9008", user: "Robert Johnson", amount: "$340.00", time: "3 hours ago", status: "Refunded" },
    ];

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Recent Sales</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-8">
                    {transactions.map((tx, i) => (
                        <div key={i} className="flex items-center">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={`/avatars/0${i + 1}.png`} alt="Avatar" />
                                <AvatarFallback>{tx.user.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="ml-4 space-y-1">
                                <p className="text-sm font-medium leading-none">{tx.user}</p>
                                <p className="text-xs text-muted-foreground">{tx.id} • {tx.time}</p>
                            </div>
                            <div className="ml-auto font-medium">
                                <div className={tx.status === 'Refunded' ? 'text-red-500 line-through' : ''}>{tx.amount}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
