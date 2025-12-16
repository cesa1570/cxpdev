import { X, Printer, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CardDescription, CardTitle } from "@/components/ui/Card";

interface OrderDetailsModalProps {
    open: boolean;
    onClose: () => void;
    order: any;
}

export function OrderDetailsModal({ open, onClose, order }: OrderDetailsModalProps) {
    if (!open || !order) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in-0">
            <div className="w-full max-w-2xl border bg-popover p-0 shadow-lg sm:rounded-lg animate-in zoom-in-95">
                <div className="flex flex-col space-y-1.5 p-6 border-b">
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-xl">Order Details: {order.id}</CardTitle>
                            <CardDescription className="mt-1">Placed on {order.date}</CardDescription>
                        </div>
                        <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 rounded-full">
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                <div className="p-6 grid gap-6">
                    {/* Customer & Status Section */}
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <h4 className="text-sm font-medium text-muted-foreground">Customer</h4>
                            <div className="font-semibold">{order.customer}</div>
                            <div className="text-sm text-muted-foreground">customer@email.com</div>
                            <div className="text-sm text-muted-foreground">+1 (555) 123-4567</div>
                        </div>
                        <div className="space-y-1 md:text-right">
                            <h4 className="text-sm font-medium text-muted-foreground">Status</h4>
                            <div>
                                <Badge>{order.status}</Badge>
                            </div>
                            <div className="text-sm text-muted-foreground mt-1">Payment: {order.payment}</div>
                        </div>
                    </div>

                    {/* Order Items Mock */}
                    <div className="border rounded-md p-4 bg-muted/20">
                        <div className="text-sm font-medium mb-3">Order Items</div>
                        <div className="flex justify-between items-center text-sm py-2 border-b last:border-0">
                            <div>
                                <span className="font-medium">Premium Noise Cancelling Headphones</span>
                                <div className="text-xs text-muted-foreground">Qty: 1</div>
                            </div>
                            <div className="font-medium">$120.50</div>
                        </div>
                        <div className="flex justify-between items-center text-sm py-2 border-b last:border-0">
                            <div>
                                <span className="font-medium">Shipping Fee</span>
                                <div className="text-xs text-muted-foreground">Standard Delivery</div>
                            </div>
                            <div className="font-medium">$0.00</div>
                        </div>
                    </div>
                </div>

                <div className="items-center p-6 pt-0 flex justify-between">
                    <div className="text-lg font-bold">
                        Total: {order.total}
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                            <Printer className="mr-2 h-4 w-4" />
                            Print
                        </Button>
                        <Button size="sm">
                            <Download className="mr-2 h-4 w-4" />
                            Invoice
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
