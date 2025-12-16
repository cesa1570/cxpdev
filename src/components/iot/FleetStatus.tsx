import { Card, CardContent } from "@/components/ui/Card";
import { Wifi, WifiOff, BatteryWarning, Activity } from "lucide-react";

export function FleetStatus() {
    return (
        <div className="grid gap-4 md:grid-cols-4">
            <Card>
                <CardContent className="p-6 flex flex-col gap-1">
                    <span className="text-sm font-medium text-muted-foreground">Total Devices</span>
                    <div className="text-2xl font-bold flex items-center justify-between">
                        124
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <span className="text-xs text-muted-foreground">All systems operational</span>
                </CardContent>
            </Card>
            <Card className="bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800">
                <CardContent className="p-6 flex flex-col gap-1">
                    <span className="text-sm font-medium text-emerald-800 dark:text-emerald-300">Online</span>
                    <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-400 flex items-center justify-between">
                        118
                        <Wifi className="h-4 w-4" />
                    </div>
                    <span className="text-xs text-emerald-600 dark:text-emerald-500">95.1% Connectivity</span>
                </CardContent>
            </Card>
            <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
                <CardContent className="p-6 flex flex-col gap-1">
                    <span className="text-sm font-medium text-red-800 dark:text-red-300">Offline</span>
                    <div className="text-2xl font-bold text-red-700 dark:text-red-400 flex items-center justify-between">
                        6
                        <WifiOff className="h-4 w-4" />
                    </div>
                    <span className="text-xs text-red-600 dark:text-red-500">Check connectivity</span>
                </CardContent>
            </Card>
            <Card className="bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800">
                <CardContent className="p-6 flex flex-col gap-1">
                    <span className="text-sm font-medium text-amber-800 dark:text-amber-300">Low Battery</span>
                    <div className="text-2xl font-bold text-amber-700 dark:text-amber-400 flex items-center justify-between">
                        3
                        <BatteryWarning className="h-4 w-4" />
                    </div>
                    <span className="text-xs text-amber-600 dark:text-amber-500">Replace/Charge soon</span>
                </CardContent>
            </Card>
        </div>
    );
}
