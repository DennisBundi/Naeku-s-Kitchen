"use client"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

export default function AdminCustomersPage() {
    // Mock data
    const customers = [
        { id: "CUST-001", name: "Alice Wanjiku", email: "alice@example.com", phone: "0712345678", orders: 5 },
        { id: "CUST-002", name: "Brian Omondi", email: "brian@example.com", phone: "0723456789", orders: 2 },
        { id: "CUST-003", name: "Carol Kamau", email: "carol@example.com", phone: "0734567890", orders: 8 },
    ]

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold tracking-tight">Customers</h1>

            <div className="rounded-md border bg-background">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Phone</TableHead>
                            <TableHead className="text-right">Total Orders</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {customers.map((cust) => (
                            <TableRow key={cust.id}>
                                <TableCell className="font-medium">{cust.name}</TableCell>
                                <TableCell>{cust.email}</TableCell>
                                <TableCell>{cust.phone}</TableCell>
                                <TableCell className="text-right">{cust.orders}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
