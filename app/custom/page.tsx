"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChefHat } from "lucide-react"

export default function CustomRequestPage() {
    return (
        <div className="container mx-auto px-4 py-12 md:py-16 max-w-2xl">
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold tracking-tight font-serif text-[#7a0000] mb-4">Custom Meal Request</h1>
                <p className="text-muted-foreground">
                    Craving something specific? Let us know what you'd like, and we'll prepare it just for you.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                        <ChefHat className="h-6 w-6 text-primary" />
                        <CardTitle>Request Details</CardTitle>
                    </div>
                    <CardDescription>
                        Please describe your meal request in detail. We'll review it and send you a quote.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="dish-name">Dish Name / Idea</Label>
                            <Input id="dish-name" placeholder="e.g., Traditional Kienyeji Chicken with Brown Ugali" required />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description & Preferences</Label>
                            <Textarea
                                id="description"
                                placeholder="Describe how you want it cooked, specific ingredients, or any special instructions..."
                                className="min-h-[120px]"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="dietary">Dietary Requirements (Optional)</Label>
                            <Input id="dietary" placeholder="e.g., Low salt, No pepper, Gluten-free" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="servings">Number of Servings</Label>
                                <Input id="servings" type="number" min="1" defaultValue="1" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="date">Preferred Date</Label>
                                <Input id="date" type="date" required />
                            </div>
                        </div>

                        <Button type="submit" className="w-full size-lg text-base">
                            Submit Request
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
