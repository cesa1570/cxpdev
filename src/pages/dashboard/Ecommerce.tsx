import { Button } from "@/components/ui/Button";
import { Plus, Download, Upload } from "lucide-react";
import { EcommerceStats } from "@/components/ecommerce/EcommerceStats";
import { RevenueChart } from "@/components/ecommerce/RevenueChart";
import { ProductPerformance } from "@/components/ecommerce/ProductPerformance";
import { OrdersTable } from "@/components/ecommerce/OrdersTable";
import { SmartAlerts } from "@/components/ecommerce/SmartAlerts";
import { ConversionFunnel } from "@/components/ecommerce/ConversionFunnel";
import { CustomerInsights } from "@/components/ecommerce/CustomerInsights";

export default function Ecommerce() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">eCommerce</h2>
                    <p className="text-muted-foreground">Manage your store, products, and orders.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="hidden sm:flex gap-2">
                        <Upload className="h-4 w-4" />
                        Import
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                        <Download className="h-4 w-4" />
                        Export
                    </Button>
                    <Button size="sm" className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add Product
                    </Button>
                </div>
            </div>

            <EcommerceStats />

            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-7">
                <div className="lg:col-span-5 h-full">
                    <RevenueChart />
                </div>
                <div className="lg:col-span-2 h-full">
                    <SmartAlerts />
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                <ConversionFunnel />
                <CustomerInsights />
            </div>

            <ProductPerformance />

            <OrdersTable />
        </div>
    );
}
