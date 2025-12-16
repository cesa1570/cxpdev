import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../components/ui/Dialog";
import { Button } from "../../components/ui/Button";
import { Label } from "../../components/ui/Label";
import { Input } from "../../components/ui/Input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/Select";
import { Textarea } from "../../components/ui/Textarea";
import { useState } from "react";

interface StockAdjustmentModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    productName?: string;
    currentStock?: number;
}

export function StockAdjustmentModal({ open, onOpenChange, productName = "Unknown Product", currentStock = 0 }: StockAdjustmentModalProps) {
    const [adjustmentType, setAdjustmentType] = useState("add");
    const [qty, setQty] = useState("");

    const newStock = adjustmentType === "add"
        ? currentStock + (parseInt(qty) || 0)
        : currentStock - (parseInt(qty) || 0);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Adjust Stock Level</DialogTitle>
                    <DialogDescription>
                        Update inventory for <span className="font-medium text-foreground">{productName}</span>
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label className="text-right">Current</Label>
                        <div className="col-span-3 font-medium">{currentStock} units</div>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="type" className="text-right">Action</Label>
                        <Select value={adjustmentType} onValueChange={setAdjustmentType}>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Select action" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="add">Add Stock (+)</SelectItem>
                                <SelectItem value="remove">Remove / Shrinkage (-)</SelectItem>
                                <SelectItem value="set">Set Exact Count (=)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="qty" className="text-right">Quantity</Label>
                        <Input
                            id="qty"
                            type="number"
                            className="col-span-3"
                            placeholder="Enter amount"
                            value={qty}
                            onChange={(e) => setQty(e.target.value)}
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="reason" className="text-right">Reason</Label>
                        <Select>
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Select reason code" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="restock">Restock / PO Receive</SelectItem>
                                <SelectItem value="return">Customer Return</SelectItem>
                                <SelectItem value="damaged">Damaged / Expired</SelectItem>
                                <SelectItem value="theft">Theft / Loss</SelectItem>
                                <SelectItem value="audit">Audit Correction</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="notes" className="text-right">Notes</Label>
                        <Textarea id="notes" className="col-span-3" placeholder="Optional details..." />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg mt-2">
                        <span className="text-sm font-medium">New Stock Level:</span>
                        <span className={`text-lg font-bold ${newStock < 0 ? 'text-red-500' : 'text-primary'}`}>
                            {adjustmentType === 'set' ? (parseInt(qty) || 0) : newStock}
                        </span>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={() => onOpenChange(false)}>Save Adjustment</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
