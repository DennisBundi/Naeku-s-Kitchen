"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, ShoppingBag, UtensilsCrossed, MessageSquare, Users, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()

    const sidebarLinks = [
        { href: "/admin", label: "Overview", icon: LayoutDashboard },
        { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
        { href: "/admin/menu", label: "Menu Management", icon: UtensilsCrossed },
        { href: "/admin/requests", label: "Custom Requests", icon: MessageSquare },
        { href: "/admin/customers", label: "Customers", icon: Users },
    ]

    return (
        <div className="flex min-h-screen bg-muted/20">
            {/* Sidebar */}
            <aside className="hidden md:flex w-64 flex-col border-r bg-background">
                <div className="h-16 flex items-center px-6 border-b">
                    <span className="text-xl font-bold text-primary font-serif">Naeku's Admin</span>
                </div>
                <div className="flex-1 py-6 px-4 space-y-1">
                    {sidebarLinks.map((link) => {
                        const Icon = link.icon
                        const isActive = pathname === link.href
                        return (
                            <Link key={link.href} href={link.href}>
                                <Button
                                    variant={isActive ? "secondary" : "ghost"}
                                    className={`w-full justify-start gap-3 ${isActive ? "bg-primary/10 text-primary hover:bg-primary/20" : ""}`}
                                >
                                    <Icon className="h-4 w-4" />
                                    {link.label}
                                </Button>
                            </Link>
                        )
                    })}
                </div>
                <div className="p-4 border-t">
                    <Link href="/">
                        <Button variant="outline" className="w-full gap-2">
                            <LogOut className="h-4 w-4" /> Back to Site
                        </Button>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    )
}
