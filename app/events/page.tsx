"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar, Users } from "lucide-react";

export default function EventsPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      event_date: formData.get("event-date") as string,
      guest_count: formData.get("guests") as string,
      details: formData.get("details") as string,
    };

    try {
      const response = await fetch("/api/events/inquire", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      // Check if response is JSON
      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text();
        console.error("Non-JSON response received:", text.substring(0, 200));
        throw new Error(
          "Server returned an invalid response. Please check the console for details."
        );
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit inquiry");
      }

      setSubmitStatus({
        type: "success",
        message:
          "Thank you! Your inquiry has been sent. We'll get back to you within 24 hours.",
      });
      e.currentTarget.reset();
    } catch (error) {
      console.error("Error submitting inquiry:", error);
      setSubmitStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Failed to submit inquiry. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16 max-w-4xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight font-serif text-[#7a0000] mb-4 sm:mb-6">
            Event Catering
          </h1>
          <div className="prose prose-sm sm:prose-base text-muted-foreground space-y-3 sm:space-y-4">
            <p>
              Planning a special occasion? Naeku's Kitchen brings the warmth of
              home-cooked Kenyan meals to your events.
            </p>
            <p>We specialize in small to medium-scale catering for:</p>
            <ul className="list-disc pl-5 space-y-2 text-foreground">
              <li>Chamas and Family Gatherings</li>
              <li>Bridal & Baby Showers</li>
              <li>Office Lunches</li>
              <li>Private Dinner Parties</li>
            </ul>
            <p className="mt-4 sm:mt-6">
              Fill out the inquiry form, and we'll get back to you with a
              customized menu and quote within 24 hours.
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Catering Inquiry</CardTitle>
            <CardDescription>Tell us about your event.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSubmit}>
              {submitStatus.type && (
                <div
                  className={`p-3 sm:p-4 rounded-md text-sm sm:text-base ${
                    submitStatus.type === "success"
                      ? "bg-green-50 text-green-800 border border-green-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {submitStatus.message}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" placeholder="07..." required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="event-date">Event Date</Label>
                  <Input
                    id="event-date"
                    name="event-date"
                    type="date"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guests">Guest Count (Approx)</Label>
                  <Input
                    id="guests"
                    name="guests"
                    type="number"
                    min="5"
                    placeholder="e.g., 20"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="details">
                  Event Details & Menu Preferences
                </Label>
                <Textarea
                  id="details"
                  name="details"
                  placeholder="Tell us about the occasion and what kind of food you're looking for..."
                  className="min-h-[100px]"
                  required
                />
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Inquiry"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
