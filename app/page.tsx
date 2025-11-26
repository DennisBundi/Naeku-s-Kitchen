import Link from "next/link";
import { ArrowRight, ChefHat, Calendar, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MenuCard } from "@/components/menu-card";

export default function Home() {
  // Mock data for featured items
  const featuredItems = [
    {
      id: "1",
      name: "Kienyeji Chicken & Mukimo",
      description:
        "Authentic free-range chicken stewed to perfection, served with traditional mashed potatoes and greens.",
      price: 850,
      image_url:
        "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop", // Placeholder
      category: "Weekly Special",
    },
    {
      id: "2",
      name: "Beef Pilau",
      description:
        "Fragrant Swahili rice dish cooked with spices and tender beef chunks.",
      price: 600,
      image_url:
        "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=800&auto=format&fit=crop", // Placeholder
      category: "Popular",
    },
    {
      id: "3",
      name: "Chapati & Ndengu",
      description:
        "Soft layered chapatis served with a hearty green gram stew.",
      price: 450,
      image_url:
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop", // Placeholder
      category: "Vegetarian",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-[#7a0000] text-white py-12 sm:py-16 md:py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black/20" /> {/* Overlay */}
        <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center text-center space-y-4 sm:space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight font-serif">
            Naeku's Kitchen
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl font-light max-w-2xl text-white/90 italic px-4">
            "Mapenzi kwa kila sahani"
          </p>
          <p className="text-base sm:text-lg max-w-xl text-white/80 px-4">
            Authentic Kenyan meals, weekly meal preps, and event catering.
            Bringing comfort and convenience to your table.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-6 sm:mt-8 w-full sm:w-auto">
            <Link href="/menu" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto font-semibold text-[#7a0000]"
              >
                Order Now
              </Button>
            </Link>
            <Link href="/custom" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-white text-[#7a0000] bg-white hover:bg-white/90 hover:text-[#7a0000]"
              >
                Custom Request
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-lg shadow-sm border">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <UtensilsCrossed className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Weekly Meal Prep</h3>
              <p className="text-muted-foreground">
                Healthy, home-cooked meals prepared weekly for individuals and
                families. Save time without compromising on taste.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-lg shadow-sm border">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <ChefHat className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Custom Requests</h3>
              <p className="text-muted-foreground">
                Craving a specific Kenyan dish? Let us know! We take custom
                orders to satisfy your unique cravings.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-lg shadow-sm border">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Event Catering</h3>
              <p className="text-muted-foreground">
                Hosting a small event, chama, or bridal shower? We provide
                delicious catering services to make your event special.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">
                Featured Menu
              </h2>
              <p className="text-muted-foreground">
                Our most popular dishes this week.
              </p>
            </div>
            <Link
              href="/menu"
              className="hidden md:flex items-center text-primary font-medium hover:underline"
            >
              View Full Menu <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {featuredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/menu">
              <Button variant="outline" className="w-full">
                View Full Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#7a0000] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to taste the difference?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join our community of happy customers enjoying authentic,
            home-cooked Kenyan meals delivered to their doorstep.
          </p>
          <Link href="/login">
            <Button
              size="lg"
              variant="secondary"
              className="font-semibold text-[#7a0000]"
            >
              Create an Account
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
