import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Download, Calendar, Filter, RefreshCw } from "lucide-react";
import { AnalyticsStats } from "@/components/analytics/AnalyticsStats";
import { RealTimeActive } from "@/components/analytics/RealTimeActive";
import { SessionTrends } from "@/components/analytics/SessionTrends";
import { TrafficSources, DeviceStats } from "@/components/analytics/AnalyticsCharts";
import { GeoDistribution } from "@/components/analytics/GeoDistribution";
import { TopPagesTable } from "@/components/analytics/TopPagesTable";

export default function Analytics() {
    const [isLoading, setIsLoading] = useState(false);
    const [dateRange, setDateRange] = useState("30d");
    const [region, setRegion] = useState("Global");

    const handleRefresh = (newRange?: string, newRegion?: string) => {
        setIsLoading(true);
        if (newRange) setDateRange(newRange);
        if (newRegion) setRegion(newRegion);

        // Simulate API delay
        setTimeout(() => {
            setIsLoading(false);
        }, 1500);
    };

    return (
        <div className="space-y-6 animate-in fade-in-50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Analytics</h2>
                    <p className="text-muted-foreground">Monitor performance: <span className="font-medium text-foreground">{region}</span> • Last {dateRange}</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        onClick={() => handleRefresh(undefined, region === "Global" ? "North America" : "Global")}
                    >
                        <Filter className="h-4 w-4" />
                        Region: {region}
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        onClick={() => handleRefresh(dateRange === "30d" ? "7d" : "30d")}
                    >
                        <Calendar className="h-4 w-4" />
                        Last {dateRange}
                    </Button>
                    <Button size="sm" className="gap-2" onClick={() => handleRefresh()}>
                        {isLoading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                        Export
                    </Button>
                </div>
            </div>

            {/* Section 1: Performance Overview */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold tracking-tight text-foreground/90">Performance Overview</h3>
                <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-4">
                    <div className="lg:col-span-3">
                        {/* @ts-ignore - Props will be added next */}
                        <AnalyticsStats isLoading={isLoading} />
                        <div className="mt-6 h-[400px] md:h-[450px]">
                            {/* @ts-ignore */}
                            <SessionTrends isLoading={isLoading} period={dateRange} />
                        </div>
                    </div>
                    <div className="lg:col-span-1 h-fit lg:h-full mt-6 lg:mt-0">
                        <RealTimeActive />
                    </div>
                </div>
            </div>

            {/* Section 2: Audience Breakdown */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold tracking-tight text-foreground/90">Audience Breakdown</h3>
                </div>
                <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <div className="grid gap-6 md:grid-cols-2 h-full">
                            {/* @ts-ignore */}
                            <TrafficSources isLoading={isLoading} />
                            {/* @ts-ignore */}
                            <DeviceStats isLoading={isLoading} />
                        </div>
                    </div>
                    {/* @ts-ignore */}
                    <GeoDistribution isLoading={isLoading} />
                </div>
            </div>

            {/* Section 3: Content Performance */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold tracking-tight text-foreground/90">Content Performance</h3>
                <div className="grid gap-6 grid-cols-1">
                    {/* @ts-ignore */}
                    <TopPagesTable isLoading={isLoading} />
                </div>
            </div>
        </div>
    );
}
