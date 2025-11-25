"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Users } from "lucide-react"

export default function EventsPage() {
    return (
        <div className="container mx-auto px-4 py-12 md:py-16 max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight font-serif text-[#7a0000] mb-6">Event Catering</h1>
                    <div className="prose text-muted-foreground space-y-4">
                        <p>
                            Planning a special occasion? Naeku's Kitchen brings the warmth of home-cooked Kenyan meals to your events.
                        </p>
                        <p>
                            We specialize in small to medium-scale catering for:
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-foreground">
                            <li>Chamas and Family Gatherings</li>
                            <li>Bridal & Baby Showers</li>
                            <li>Office Lunches</li>
                            <li>Private Dinner Parties</li>
                        </ul>
                        <p className="mt-6">
                            Fill out the inquiry form, and we'll get back to you with a customized menu and quote within 24 hours.
                        </p>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Catering Inquiry</CardTitle>
                        <CardDescription>
                            Tell us about your event.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Name</Label>
                                    <Input id="name" placeholder="Your name" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input id="phone" placeholder="07..." required />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="your@email.com" required />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="event-date">Event Date</Label>
                                    <Input id="event-date" type="date" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="guests">Guest Count (Approx)</Label>
                                    <Input id="guests" type="number" min="5" placeholder="e.g., 20" required />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="details">Event Details & Menu Preferences</Label>
                                <Textarea
                                    id="details"
                                    placeholder="Tell us about the occasion and what kind of food you're looking for..."
                                    className="min-h-[100px]"
                                    required
                                />
                            </div>

                            <Button type="submit" className="w-full">
                                Send Inquiry
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
