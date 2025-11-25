"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/context/cart-context"

export default function CartPage() {
    const { items, updateQuantity, removeItem, cartTotal } = useCart()

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center space-y-4">
                <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center">
                    <Trash2 className="h-10 w-10 text-muted-foreground" />
                </div>
                <h1 className="text-2xl font-bold">Your cart is empty</h1>
                <p className="text-muted-foreground max-w-sm">
                    Looks like you haven't added any meals yet. Browse our menu to find something delicious.
                </p>
                <Link href="/menu">
                    <Button className="mt-4">Browse Menu</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-12 md:py-16">
            <h1 className="text-3xl font-bold tracking-tight font-serif text-[#7a0000] mb-8">Your Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-6">
                    {items.map((item) => (
                        <div key={item.id} className="flex gap-4 py-4 border-b last:border-0">
                            <div className="relative h-24 w-24 rounded-md overflow-hidden flex-shrink-0">
                                <Image
                                    src={item.image_url || "/placeholder-food.jpg"}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <div className="flex flex-col flex-1 justify-between">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-semibold text-lg">{item.name}</h3>
                                        <p className="text-sm text-muted-foreground">KES {item.price}</p>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-muted-foreground hover:text-destructive"
                                        onClick={() => removeItem(item.id)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>

                                <div className="flex items-center gap-3 mt-2">
                                    <div className="flex items-center border rounded-md">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 rounded-none"
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            disabled={item.quantity <= 1}
                                        >
                                            <Minus className="h-3 w-3" />
                                        </Button>
                                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 rounded-none"
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        >
                                            <Plus className="h-3 w-3" />
                                        </Button>
                                    </div>
                                    <div className="ml-auto font-bold">
                                        KES {item.price * item.quantity}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-muted/30 rounded-lg p-6 border sticky top-24">
                        <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span>KES {cartTotal}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Delivery Fee</span>
                                <span>Calculated at checkout</span>
                            </div>
                        </div>

                        <Separator className="my-4" />

                        <div className="flex justify-between font-bold text-lg mb-6">
                            <span>Total</span>
                            <span>KES {cartTotal}</span>
                        </div>

                        <Link href="/checkout">
                            <Button className="w-full size-lg text-base gap-2">
                                Proceed to Checkout <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>

                        <p className="text-xs text-muted-foreground text-center mt-4">
                            Secure payments via Paystack (M-Pesa & Card)
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
