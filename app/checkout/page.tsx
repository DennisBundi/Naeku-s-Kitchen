"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/context/cart-context"
import { Loader2 } from "lucide-react"

export default function CheckoutPage() {
    const { items, cartTotal, clearCart } = useCart()
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [deliveryType, setDeliveryType] = useState("delivery")

    useEffect(() => {
        if (items.length === 0) {
            router.push("/cart")
        }
    }, [items, router])

    if (items.length === 0) {
        return null
    }

    const handleCheckout = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        // Simulate Paystack payment processing
        setTimeout(() => {
            setIsLoading(false)
            clearCart()
            alert("Order placed successfully! (Mock Payment)")
            router.push("/")
        }, 2000)
    }

    return (
        <div className="container mx-auto px-4 py-12 md:py-16 max-w-4xl">
            <h1 className="text-3xl font-bold tracking-tight font-serif text-[#7a0000] mb-8">Checkout</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Checkout Form */}
                <div className="space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Contact Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName">First Name</Label>
                                    <Input id="firstName" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lastName">Last Name</Label>
                                    <Input id="lastName" required />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input id="phone" placeholder="07..." required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" required />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Delivery Method</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <RadioGroup defaultValue="delivery" onValueChange={setDeliveryType}>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="delivery" id="delivery" />
                                    <Label htmlFor="delivery">Delivery (Countrywide)</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="pickup" id="pickup" />
                                    <Label htmlFor="pickup">Pickup (Nairobi)</Label>
                                </div>
                            </RadioGroup>

                            {deliveryType === "delivery" && (
                                <div className="space-y-2 mt-4">
                                    <Label htmlFor="address">Delivery Address</Label>
                                    <Input id="address" placeholder="Street, Building, Apartment..." required />
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Order Summary */}
                <div>
                    <Card className="sticky top-24">
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                            <CardDescription>{items.length} items in cart</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                                {items.map((item) => (
                                    <div key={item.id} className="flex justify-between text-sm">
                                        <span>{item.quantity}x {item.name}</span>
                                        <span>KES {item.price * item.quantity}</span>
                                    </div>
                                ))}
                            </div>

                            <Separator />

                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span>KES {cartTotal}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Delivery Fee</span>
                                    <span>{deliveryType === "delivery" ? "KES 200" : "Free"}</span>
                                </div>
                            </div>

                            <Separator />

                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>KES {cartTotal + (deliveryType === "delivery" ? 200 : 0)}</span>
                            </div>

                            <Button className="w-full size-lg mt-4" onClick={handleCheckout} disabled={isLoading}>
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...
                                    </>
                                ) : (
                                    "Pay Now"
                                )}
                            </Button>
                            <p className="text-xs text-muted-foreground text-center">
                                Secured by Paystack
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
