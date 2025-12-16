import { Progress } from "../ui/Progress";

const trafficData = [
    { source: "Direct", value: 45, color: "bg-primary" },
    { source: "Social Media", value: 25, color: "bg-sky-500" },
    { source: "Organic Search", value: 20, color: "bg-emerald-500" },
    { source: "Referral", value: 10, color: "bg-amber-500" },
];

export function TrafficStats() {
    return (
        <div className="space-y-5">
            {trafficData.map((item) => (
                <div key={item.source} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{item.source}</span>
                        <span className="text-muted-foreground">{item.value}%</span>
                    </div>
                    <Progress value={item.value} className="h-2" indicatorColor={item.color} />
                </div>
            ))}
        </div>
    );
}
