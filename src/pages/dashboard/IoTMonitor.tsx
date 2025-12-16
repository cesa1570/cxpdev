import { FleetStatus } from "../../components/iot/FleetStatus";
import { SensorGauge } from "../../components/iot/SensorGauge";
import { TelemetryChart } from "../../components/iot/TelemetryChart";
import { ControlPanel } from "../../components/iot/ControlPanel";
import { AlertLog } from "../../components/iot/AlertLog";
import { Button } from "@/components/ui/Button";
import { RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

export default function IoTMonitor() {
    const [lastUpdated, setLastUpdated] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setLastUpdated(new Date());
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="space-y-6 animate-in fade-in-50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">IoT Monitor</h2>
                    <p className="text-muted-foreground flex items-center gap-2">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                        </span>
                        Real-time Fleet Status & Telemetry
                        <span className="text-xs ml-2 opacity-50">Updated: {lastUpdated.toLocaleTimeString()}</span>
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="gap-2">
                        <RefreshCw className="h-4 w-4" />
                        Force Refresh
                    </Button>
                </div>
            </div>

            {/* 1. Fleet Status */}
            <FleetStatus />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {/* 2. Main View: Map or Device Grid (Placeholder for now, using Gauges) */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Live Telemetry (Zone A)</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-6">
                            <SensorGauge label="Temperature" value={78} unit="°C" max={100} threshold={80} />
                            <SensorGauge label="Humidity" value={45} unit="%" max={100} threshold={90} />
                            <SensorGauge label="Pressure" value={1013} unit="hPa" max={1200} threshold={1150} />
                        </CardContent>
                    </Card>

                    <Card className="flex-1 flex flex-col">
                        <CardHeader>
                            <CardTitle>Power Consumption Trends</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <TelemetryChart />
                        </CardContent>
                    </Card>
                </div>

                {/* 3. Sidebar: Alerts & Control */}
                <div className="flex flex-col gap-6">
                    <AlertLog />
                    <ControlPanel />
                </div>
            </div>
        </div>
    );
}
