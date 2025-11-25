"use client"

import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export default function AdminRequestsPage() {
    // Mock data
    const requests = [
        { id: "REQ-001", customer: "David Kimani", dish: "Whole Goat Roast", date: "2023-11-05", status: "Pending" },
        { id: "REQ-002", customer: "Esther Njeri", dish: "Mukimo & Beef Stew (Large Pot)", date: "2023-11-02", status: "Quoted" },
    ]

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold tracking-tight">Custom Requests</h1>

            <div className="rounded-md border bg-background">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Request ID</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Dish / Event</TableHead>
                            <TableHead>Date Needed</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {requests.map((req) => (
                            <TableRow key={req.id}>
                                <TableCell className="font-medium">{req.id}</TableCell>
                                <TableCell>{req.customer}</TableCell>
                                <TableCell>{req.dish}</TableCell>
                                <TableCell>{req.date}</TableCell>
                                <TableCell>
                                    <Badge variant={req.status === "Pending" ? "secondary" : "outline"}>
                                        {req.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="outline" size="sm">View Details</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
