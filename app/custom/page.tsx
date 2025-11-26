"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChefHat } from "lucide-react"

export default function CustomRequestPage() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState<{
        type: "success" | "error" | null
        message: string
    }>({ type: null, message: "" })

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsSubmitting(true)
        setSubmitStatus({ type: null, message: "" })

        const formData = new FormData(e.currentTarget)
        const data = {
            dishName: formData.get("dish-name") as string,
            description: formData.get("description") as string,
            dietaryRequirements: formData.get("dietary") as string,
            servings: formData.get("servings") as string,
            preferredDate: formData.get("date") as string,
        }

        try {
            const response = await fetch("/api/custom/request", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            })

            // Check if response is JSON
            const contentType = response.headers.get("content-type")
            if (!contentType || !contentType.includes("application/json")) {
                const text = await response.text()
                console.error("Non-JSON response received:", text.substring(0, 200))
                throw new Error("Server returned an invalid response. Please check the console for details.")
            }

            const result = await response.json()

            if (!response.ok) {
                throw new Error(result.error || "Failed to submit request")
            }

            setSubmitStatus({
                type: "success",
                message: "Thank you! Your custom meal request has been submitted. We'll review it and send you a quote soon.",
            })
            e.currentTarget.reset()
        } catch (error) {
            console.error("Error submitting request:", error)
            setSubmitStatus({
                type: "error",
                message:
                    error instanceof Error
                        ? error.message
                        : "Failed to submit request. Please try again.",
            })
        } finally {
            setIsSubmitting(false)
        }
    }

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
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {submitStatus.type && (
                            <div
                                className={`p-4 rounded-md ${
                                    submitStatus.type === "success"
                                        ? "bg-green-50 text-green-800 border border-green-200"
                                        : "bg-red-50 text-red-800 border border-red-200"
                                }`}
                            >
                                {submitStatus.message}
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="dish-name">Dish Name / Idea</Label>
                            <Input id="dish-name" name="dish-name" placeholder="e.g., Traditional Kienyeji Chicken with Brown Ugali" required />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description & Preferences</Label>
                            <Textarea
                                id="description"
                                name="description"
                                placeholder="Describe how you want it cooked, specific ingredients, or any special instructions..."
                                className="min-h-[120px]"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="dietary">Dietary Requirements (Optional)</Label>
                            <Input id="dietary" name="dietary" placeholder="e.g., Low salt, No pepper, Gluten-free" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="servings">Number of Servings</Label>
                                <Input id="servings" name="servings" type="number" min="1" defaultValue="1" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="date">Preferred Date</Label>
                                <Input id="date" name="date" type="date" required />
                            </div>
                        </div>

                        <Button type="submit" className="w-full size-lg text-base" disabled={isSubmitting}>
                            {isSubmitting ? "Submitting..." : "Submit Request"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
