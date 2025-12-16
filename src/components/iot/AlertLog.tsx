import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { AlertTriangle, Info, CheckCircle, XCircle } from "lucide-react";
// We don't have ScrollArea component, using simple div with overflow

const alerts = [
    { id: 1, type: "critical", message: "Temp Sensor (Zone A) exceeded 90°C", time: "10:45:22" },
    { id: 2, type: "warning", message: "Device #12 disconnected", time: "10:40:15" },
    { id: 3, type: "info", message: "System maintenance scheduled", time: "09:00:00" },
    { id: 4, type: "success", message: "Firmware update completed", time: "08:30:45" },
    { id: 5, type: "warning", message: "Battery low on Device #45", time: "08:15:20" },
];

export function AlertLog() {
    return (
        <Card className="h-full max-h-[500px] flex flex-col">
            <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between text-base">
                    Recent Alerts
                    <span className="text-xs font-normal text-muted-foreground bg-muted px-2 py-1 rounded-full">5 New</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto pr-2 space-y-4">
                {alerts.map((alert) => (
                    <div key={alert.id} className="flex gap-3 items-start p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer border border-transparent hover:border-muted-foreground/20">
                        <div className="mt-0.5">
                            {alert.type === "critical" && <XCircle className="h-5 w-5 text-red-500" />}
                            {alert.type === "warning" && <AlertTriangle className="h-5 w-5 text-amber-500" />}
                            {alert.type === "info" && <Info className="h-5 w-5 text-blue-500" />}
                            {alert.type === "success" && <CheckCircle className="h-5 w-5 text-emerald-500" />}
                        </div>
                        <div className="flex-1 space-y-1">
                            <p className="text-sm font-medium leading-none">{alert.message}</p>
                            <p className="text-xs text-muted-foreground">{alert.time}</p>
                        </div>
                    </div>
                ))}
                <div className="text-center pt-2">
                    <button className="text-xs text-primary hover:underline">View All Logs</button>
                </div>
            </CardContent>
        </Card>
    );
}
