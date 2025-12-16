import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { Plus, Download, ScanBarcode } from "lucide-react";
import { InventoryStats } from "../../components/pos/InventoryStats";
import { InventoryList } from "../../components/pos/InventoryList";
import { PosTerminal } from "../../components/pos/PosTerminal";
import { RecentTransactions } from "../../components/pos/RecentTransactions";

export default function POSInventory() {
    return (
        <div className="space-y-6 animate-in fade-in-50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">POS & Inventory</h2>
                    <p className="text-muted-foreground">Manage stock levels and process in-store transactions.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="gap-2">
                        <Download className="h-4 w-4" />
                        Export Report
                    </Button>
                    <Button size="sm" className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add Product
                    </Button>
                </div>
            </div>

            <Tabs defaultValue="overview" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="overview">Overview & Inventory</TabsTrigger>
                    <TabsTrigger value="pos" className="gap-2">
                        <ScanBarcode className="h-4 w-4" />
                        POS Terminal
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                    <InventoryStats />
                    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
                        <div className="lg:col-span-2">
                            <InventoryList />
                        </div>
                        <div>
                            <RecentTransactions />
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="pos">
                    <PosTerminal />
                </TabsContent>
            </Tabs>
        </div>
    );
}
