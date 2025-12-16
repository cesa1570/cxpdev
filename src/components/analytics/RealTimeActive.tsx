import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";

interface RealTimeActiveProps {
    isLoading?: boolean;
}

export function RealTimeActive({ isLoading }: RealTimeActiveProps) {
    const pages = [
        { path: "/home", users: 45 },
        { path: "/products/iphone-15", users: 28 },
        { path: "/checkout", users: 12 },
        { path: "/blog/trends-2024", users: 8 },
        { path: "/about", users: 5 },
    ];

    return (
        <Card className="h-full bg-primary text-primary-foreground dark:bg-primary/90 overflow-hidden relative">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 p-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
            <div className="absolute bottom-0 left-0 p-24 bg-black/10 rounded-full blur-2xl -ml-12 -mb-12 pointer-events-none" />

            <CardHeader className="pb-2 relative z-10 text-primary-foreground">
                <CardTitle className="text-sm font-medium opacity-90">Real-Time Users</CardTitle>
                <CardDescription className="text-primary-foreground/70">Right now</CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
                {isLoading ? (
                    <div className="flex flex-col gap-6">
                        <div className="space-y-2">
                            <Skeleton className="h-12 w-24 bg-white/20" />
                            <Skeleton className="h-4 w-32 bg-white/10" />
                        </div>
                        <div className="space-y-3">
                            <Skeleton className="h-3 w-20 bg-white/10" />
                            <div className="space-y-2">
                                <Skeleton className="h-6 w-full bg-white/10" />
                                <Skeleton className="h-6 w-full bg-white/10" />
                                <Skeleton className="h-6 w-full bg-white/10" />
                            </div>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="flex flex-col gap-1 mb-6">
                            <span className="text-5xl font-bold tracking-tight">142</span>
                            <div className="flex items-center gap-2">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                                </span>
                                <span className="text-sm font-medium opacity-90">Active visitors</span>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <p className="text-xs font-semibold uppercase tracking-wider opacity-70">Top Active Pages</p>
                            <div className="space-y-2">
                                {pages.map((page, i) => (
                                    <div key={i} className="flex items-center justify-between text-sm">
                                        <span className="opacity-90 truncate max-w-[180px]">{page.path}</span>
                                        <Badge variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-0">
                                            {page.users}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-white/10 text-xs text-center opacity-70">
                            Updated every 3 seconds
                        </div>
                    </>
                )}
            </CardContent>
        </Card>
    );
}
