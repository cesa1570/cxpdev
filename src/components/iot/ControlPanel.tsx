import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Power, RefreshCw, AlertTriangle, Fan, Lightbulb } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
// Using input range for slider simulation since we don't have a Slider component yet
// and installing one might fail.

export function ControlPanel() {
    const [systemState, setSystemState] = useState("Running");
    const [fanSpeed, setFanSpeed] = useState(50);
    const [lighting, setLighting] = useState(80);

    const toggleSystem = () => {
        setSystemState(prev => prev === "Running" ? "Stopped" : "Running");
    };

    return (
        <Card className="h-fit">
            <CardHeader>
                <CardTitle className="flex items-center justify-between">
                    Control Center
                    <Badge variant={systemState === "Running" ? "default" : "destructive"}>
                        {systemState}
                    </Badge>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Main Power Controls */}
                <div className="grid grid-cols-2 gap-4">
                    <Button
                        variant={systemState === "Running" ? "danger" : "primary"}
                        className="h-20 flex flex-col gap-2"
                        onClick={toggleSystem}
                    >
                        <Power className="h-6 w-6" />
                        {systemState === "Running" ? "Stop System" : "Start System"}
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col gap-2">
                        <RefreshCw className="h-6 w-6" />
                        Reboot All
                    </Button>
                </div>

                {/* Manual Overrides */}
                <div className="space-y-4 pt-4 border-t">
                    <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Manual Overrides</h4>

                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Fan className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm font-medium">Fan Speed</span>
                            </div>
                            <span className="text-sm font-bold">{fanSpeed}%</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={fanSpeed}
                            onChange={(e) => setFanSpeed(parseInt(e.target.value))}
                            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                        />
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Lightbulb className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm font-medium">Lighting Intensity</span>
                            </div>
                            <span className="text-sm font-bold">{lighting}%</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={lighting}
                            onChange={(e) => setLighting(parseInt(e.target.value))}
                            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                        />
                    </div>
                </div>

                {/* Emergency Stop */}
                <Button variant="danger" className="w-full gap-2 mt-4 animate-pulse">
                    <AlertTriangle className="h-5 w-5" />
                    EMERGENCY STOP
                </Button>
            </CardContent>
        </Card>
    );
}
