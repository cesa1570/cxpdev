import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";

const geoData = [
    { country: "United States", visitors: 35000, color: "bg-blue-500" },
    { country: "India", visitors: 12500, color: "bg-emerald-500" },
    { country: "Germany", visitors: 8500, color: "bg-amber-500" },
    { country: "Japan", visitors: 6200, color: "bg-purple-500" },
    { country: "United Kingdom", visitors: 5400, color: "bg-pink-500" },
];

export function GeoDistribution({ isLoading }: { isLoading?: boolean }) {
    const max = Math.max(...geoData.map(d => d.visitors));

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Geographic Distribution</CardTitle>
                <CardDescription>Top countries by visitor count</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {isLoading ? (
                        Array(5).fill(0).map((_, i) => (
                            <div key={i} className="flex items-center gap-4">
                                <Skeleton className="w-[100px] h-4" />
                                <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                                    <Skeleton className="h-full w-full" />
                                </div>
                                <Skeleton className="w-[50px] h-4" />
                            </div>
                        ))
                    ) : (
                        geoData.map((item, i) => (
                            <div key={i} className="flex items-center gap-4">
                                <div className="w-[100px] text-sm font-medium truncate text-muted-foreground">
                                    {item.country}
                                </div>
                                <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${item.color}`}
                                        style={{ width: `${(item.visitors / max) * 100}%` }}
                                    />
                                </div>
                                <div className="w-[50px] text-sm text-right font-bold tabular-nums">
                                    {(item.visitors / 1000).toFixed(1)}k
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
