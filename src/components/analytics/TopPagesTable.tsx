import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ArrowUpRight, ArrowDownRight, ExternalLink } from "lucide-react";
import { Skeleton } from "@/components/ui/Skeleton";

const pagesData = [
    { path: "/home", title: "Homepage - CXPDEV Dashboard", views: 24500, unique: 18000, bounce: "42%", change: "+12%" },
    { path: "/products", title: "All Products Catalog", views: 12400, unique: 9800, bounce: "35%", change: "+5%" },
    { path: "/blog/trends", title: "2024 Design Trends", views: 8500, unique: 7600, bounce: "65%", change: "-2%" },
    { path: "/pricing", title: "Pricing & Plans", views: 6200, unique: 4500, bounce: "28%", change: "+15%" },
    { path: "/contact", title: "Contact Support", views: 3400, unique: 2800, bounce: "40%", change: "+1%" },
    { path: "/checkout", title: "Secure Checkout", views: 2800, unique: 2600, bounce: "15%", change: "+8%" },
];

export function TopPagesTable({ isLoading }: { isLoading?: boolean }) {
    return (
        <Card className="col-span-1 lg:col-span-2">
            <CardHeader>
                <CardTitle>Top Viewed Pages</CardTitle>
                <CardDescription>Performance metrics by page performance</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/50 text-muted-foreground">
                            <tr>
                                <th className="h-10 px-4 font-medium">Page Path</th>
                                <th className="h-10 px-4 font-medium text-right">Page Views</th>
                                <th className="h-10 px-4 font-medium text-right hidden md:table-cell">Unique</th>
                                <th className="h-10 px-4 font-medium text-right">Bounce Rate</th>
                                <th className="h-10 px-4 font-medium text-right">Trend</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                Array(5).fill(0).map((_, i) => (
                                    <tr key={i} className="border-t">
                                        <td className="p-4"><Skeleton className="h-10 w-48" /></td>
                                        <td className="p-4"><Skeleton className="h-4 w-12 ml-auto" /></td>
                                        <td className="p-4 hidden md:table-cell"><Skeleton className="h-4 w-12 ml-auto" /></td>
                                        <td className="p-4"><Skeleton className="h-6 w-16 ml-auto" /></td>
                                        <td className="p-4"><Skeleton className="h-4 w-12 ml-auto" /></td>
                                    </tr>
                                ))
                            ) : (
                                pagesData.map((page, i) => (
                                    <tr key={i} className="border-t hover:bg-muted/50 transition-colors">
                                        <td className="p-4">
                                            <div className="flex flex-col">
                                                <span className="font-medium text-foreground">{page.title}</span>
                                                <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                    {page.path}
                                                    <ExternalLink className="h-3 w-3 opacity-50 hover:opacity-100 cursor-pointer" />
                                                </span>
                                            </div>
                                        </td>
                                        <td className="p-4 text-right font-medium">{page.views.toLocaleString()}</td>
                                        <td className="p-4 text-right text-muted-foreground hidden md:table-cell">{page.unique.toLocaleString()}</td>
                                        <td className="p-4 text-right">
                                            <Badge variant="outline" className={
                                                parseInt(page.bounce) > 50 ? "text-amber-600 border-amber-200" : "text-emerald-600 border-emerald-200"
                                            }>
                                                {page.bounce}
                                            </Badge>
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className={`flex items-center justify-end gap-1 ${page.change.startsWith('+') ? 'text-emerald-600' : 'text-red-600'}`}>
                                                {page.change.startsWith('+') ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                                                {page.change}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
}
