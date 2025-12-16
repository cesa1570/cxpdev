import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { AlertTriangle, ArrowDown, ArrowUp, PackageOpen } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

export function SmartAlerts() {
    const alerts = [
        {
            id: 1,
            type: 'critical',
            title: "Sales Drop Detect",
            message: "Revenue is down 15% vs last week in Electronics category.",
            icon: ArrowDown,
            action: "View Report"
        },
        {
            id: 2,
            type: 'warning',
            title: "Low Inventory",
            message: "3 Top-selling items are running low (< 5 units).",
            icon: PackageOpen,
            action: "Restock"
        },
        {
            id: 3,
            type: 'info',
            title: "High Traffic",
            message: "Unusual spike in mobile traffic (+40%) from Social ads.",
            icon: ArrowUp,
            action: "Analyze"
        }
    ];

    return (
        <Card className="h-full">
            <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                    <AlertTriangle className="h-4 w-4 text-primary" />
                    Smart Alerts
                    <Badge variant="outline" className="ml-auto text-xs font-normal">3 New</Badge>
                </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
                {alerts.map((alert) => (
                    <div key={alert.id} className="flex items-start gap-4 p-3 rounded-lg border bg-muted/30 hover:bg-muted/50 transition-colors">
                        <div className={`p-2 rounded-full shrink-0 ${alert.type === 'critical' ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' :
                                alert.type === 'warning' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400' :
                                    'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                            }`}>
                            <alert.icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 space-y-1">
                            <p className="font-medium text-sm">{alert.title}</p>
                            <p className="text-xs text-muted-foreground leading-relaxed">{alert.message}</p>
                            <button className="text-xs font-medium text-primary hover:underline mt-1">
                                {alert.action}
                            </button>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
