import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/Table";

const auditLogs = [
    { id: 1, date: "2024-05-20 14:30", item: "Wireless Headphones", type: "Sale", change: -1, balance: 44, user: "John (POS)", reason: "Order #1234" },
    { id: 2, date: "2024-05-20 10:15", item: "Ergonomic Chair", type: "Adjustment", change: -2, balance: 8, user: "Sarah (Admin)", reason: "Damaged during shipping" },
    { id: 3, date: "2024-05-19 18:00", item: "Monitor Stand", type: "Restock", change: +20, balance: 25, user: "Mike (Warehouse)", reason: "PO #999 Received" },
    { id: 4, date: "2024-05-19 12:45", item: "Wireless Headphones", type: "Return", change: +1, balance: 45, user: "John (POS)", reason: "Customer Return" },
    { id: 5, date: "2024-05-18 09:00", item: "USB-C Hub", type: "Sale", change: -1, balance: 0, user: "Online Store", reason: "Order #1100" },
];

export function AuditTrail() {
    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Stock Movement History (Audit Trail)</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date/Time</TableHead>
                                <TableHead>Item</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead className="text-right">Change</TableHead>
                                <TableHead className="text-right">Balance</TableHead>
                                <TableHead>User</TableHead>
                                <TableHead>Reason</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {auditLogs.map((log) => (
                                <TableRow key={log.id} className="hover:bg-muted/50">
                                    <TableCell className="font-mono text-xs text-muted-foreground">{log.date}</TableCell>
                                    <TableCell className="font-medium">{log.item}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={
                                            log.type === "Sale" ? "border-blue-500 text-blue-500" :
                                                log.type === "Adjustment" ? "border-amber-500 text-amber-500" :
                                                    log.type === "Restock" ? "border-emerald-500 text-emerald-500" :
                                                        "border-gray-500"
                                        }>
                                            {log.type}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className={`text-right font-bold ${log.change > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                        {log.change > 0 ? `+${log.change}` : log.change}
                                    </TableCell>
                                    <TableCell className="text-right text-muted-foreground">{log.balance}</TableCell>
                                    <TableCell className="text-sm">{log.user}</TableCell>
                                    <TableCell className="text-xs text-muted-foreground italic">{log.reason}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}
