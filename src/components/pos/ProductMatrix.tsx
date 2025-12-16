import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/Table";

const variants = [
    { size: "S", color: "Red", sku: "TSH-RED-S", stock: 12, price: 19.99 },
    { size: "M", color: "Red", sku: "TSH-RED-M", stock: 45, price: 19.99 },
    { size: "L", color: "Red", sku: "TSH-RED-L", stock: 8, price: 19.99 },
    { size: "S", color: "Blue", sku: "TSH-BLU-S", stock: 20, price: 19.99 },
    { size: "M", color: "Blue", sku: "TSH-BLU-M", stock: 150, price: 19.99 },
];

export function ProductMatrix() {
    return (
        <div className="rounded-md border mt-2 bg-muted/10">
            <div className="p-3 bg-muted/30 text-xs font-semibold text-muted-foreground border-b flex justify-between items-center">
                <span>VARIANTS MATRIX</span>
                <span className="text-primary cursor-pointer hover:underline">Manage Variants</span>
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="h-8">Size</TableHead>
                        <TableHead className="h-8">Color</TableHead>
                        <TableHead className="h-8">SKU</TableHead>
                        <TableHead className="h-8 text-right">Stock</TableHead>
                        <TableHead className="h-8 text-right">Price</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {variants.map((v, i) => (
                        <TableRow key={i} className="hover:bg-muted/20">
                            <TableCell className="py-2">{v.size}</TableCell>
                            <TableCell className="py-2">
                                <div className="flex items-center gap-2">
                                    <div className={`w-3 h-3 rounded-full ${v.color === 'Red' ? 'bg-red-500' : 'bg-blue-500'}`} />
                                    {v.color}
                                </div>
                            </TableCell>
                            <TableCell className="py-2 text-xs font-mono text-muted-foreground">{v.sku}</TableCell>
                            <TableCell className="py-2 text-right">
                                <div className={`font-medium ${v.stock < 10 ? 'text-amber-600' : ''}`}>
                                    {v.stock}
                                </div>
                            </TableCell>
                            <TableCell className="py-2 text-right">${v.price}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
