import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Search, Filter, MoreHorizontal, History, Package, AlertTriangle } from "lucide-react";
import { useState } from "react";
import { StockAdjustmentModal } from "./StockAdjustmentModal";
import { ProductMatrix } from "./ProductMatrix";
import { AuditTrail } from "./AuditTrail";

export function InventoryList() {
    const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
    const [isAdjustmentOpen, setIsAdjustmentOpen] = useState(false);
    const [expandedRow, setExpandedRow] = useState<string | null>(null);
    const [showAudit, setShowAudit] = useState(false);

    const products = [
        { id: "SKU-001", name: "Wireless Headphones", category: "Electronics", stock: 45, price: "$129.00", status: "In Stock" },
        { id: "SKU-002", name: "Ergonomic Chair", category: "Furniture", stock: 8, price: "$349.00", status: "Low Stock", hasVariants: true },
        { id: "SKU-003", name: "Mechanical Keyboard", category: "Electronics", stock: 120, price: "$199.00", status: "In Stock", hasVariants: true },
        { id: "SKU-004", name: "USB-C Hub", category: "Accessories", stock: 0, price: "$49.00", status: "Out of Stock" },
        { id: "SKU-005", name: "Monitor Stand", category: "Furniture", stock: 25, price: "$89.00", status: "In Stock" },
    ];

    const openAdjustment = (productName: string) => {
        setSelectedProduct(productName);
        setIsAdjustmentOpen(true);
    };

    const toggleExpand = (id: string) => {
        setExpandedRow(expandedRow === id ? null : id);
    };

    if (showAudit) {
        return (
            <div className="space-y-4">
                <Button variant="outline" onClick={() => setShowAudit(false)} className="mb-2">
                    ← Back to Inventory
                </Button>
                <AuditTrail />
            </div>
        )
    }

    return (
        <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Inventory Management</CardTitle>
                    <CardDescription>View and update stock levels</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => setShowAudit(true)}>
                        <History className="h-4 w-4 mr-2" />
                        Audit Log
                    </Button>
                    <div className="relative w-48 lg:w-64">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search SKU, Name..." className="pl-8" />
                    </div>
                    <Button variant="outline" size="icon">
                        <Filter className="h-4 w-4" />
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/50 text-muted-foreground">
                            <tr>
                                <th className="h-10 px-4 font-medium">Product / SKU</th>
                                <th className="h-10 px-4 font-medium">Category</th>
                                <th className="h-10 px-4 font-medium text-right">Price</th>
                                <th className="h-10 px-4 font-medium text-center">Stock Level</th>
                                <th className="h-10 px-4 font-medium">Status</th>
                                <th className="h-10 px-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <>
                                    <tr key={product.id} className={`border-t transition-colors ${expandedRow === product.id ? 'bg-muted/30' : 'hover:bg-muted/50'}`}>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                {product.hasVariants && (
                                                    <Button variant="ghost" size="icon" className="h-5 w-5" onClick={() => toggleExpand(product.id)}>
                                                        <Package className="h-3 w-3" />
                                                    </Button>
                                                )}
                                                <div>
                                                    <div className="font-medium">{product.name}</div>
                                                    <div className="text-xs text-muted-foreground cursor-pointer hover:underline hover:text-primary">{product.id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">{product.category}</td>
                                        <td className="p-4 text-right">{product.price}</td>
                                        <td className="p-4 text-center">
                                            <div className="flex items-center justify-center gap-2">
                                                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full hover:bg-red-100 hover:text-red-600" onClick={() => openAdjustment(product.name)}>
                                                    <AlertTriangle className="h-3 w-3" />
                                                </Button>
                                                <span className="w-8 text-center font-bold">{product.stock}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <Badge variant="secondary" className={
                                                product.status === "In Stock" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                                                    product.status === "Low Stock" ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" :
                                                        "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                                            }>
                                                {product.status}
                                            </Badge>
                                        </td>
                                        <td className="p-4 text-right">
                                            <Button variant="ghost" size="icon">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </td>
                                    </tr>
                                    {expandedRow === product.id && (
                                        <tr className="bg-muted/10">
                                            <td colSpan={6} className="p-4 pt-0">
                                                <ProductMatrix />
                                            </td>
                                        </tr>
                                    )}
                                </>
                            ))}
                        </tbody>
                    </table>
                </div>

                <StockAdjustmentModal
                    open={isAdjustmentOpen}
                    onOpenChange={setIsAdjustmentOpen}
                    productName={selectedProduct || ""}
                    currentStock={45} // Mock data
                />
            </CardContent>
        </Card>
    );
}
