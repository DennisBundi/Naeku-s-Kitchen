"use client"

import { useState, useMemo } from "react"
import { MenuCard } from "@/components/menu-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export default function MenuPage() {
    // Mock data - eventually fetch from Supabase
    const menuItems = [
        {
            id: "1",
            name: "Kienyeji Chicken & Mukimo",
            description: "Authentic free-range chicken stewed to perfection, served with traditional mashed potatoes and greens.",
            price: 850,
            image_url: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop",
            category: "Weekly Special",
        },
        {
            id: "2",
            name: "Beef Pilau",
            description: "Fragrant Swahili rice dish cooked with spices and tender beef chunks.",
            price: 600,
            image_url: "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=800&auto=format&fit=crop",
            category: "Popular",
        },
        {
            id: "3",
            name: "Chapati & Ndengu",
            description: "Soft layered chapatis served with a hearty green gram stew.",
            price: 450,
            image_url: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop",
            category: "Vegetarian",
        },
        {
            id: "4",
            name: "Samaki Wa Kupaka",
            description: "Grilled fish coated in a rich, spicy coconut sauce. A coastal favorite.",
            price: 950,
            image_url: "https://images.unsplash.com/photo-1606502973842-f64bc2f6d0d1?q=80&w=800&auto=format&fit=crop",
            category: "Seafood",
        },
        {
            id: "5",
            name: "Matoke & Groundnut Sauce",
            description: "Steamed green bananas served with a savory peanut sauce.",
            price: 500,
            image_url: "https://images.unsplash.com/photo-1604579278540-b8754e0207d3?q=80&w=800&auto=format&fit=crop",
            category: "Vegetarian",
        },
        {
            id: "6",
            name: "Samosa (Beef)",
            description: "Crispy pastry triangles filled with spiced minced beef. Order of 3.",
            price: 150,
            image_url: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop",
            category: "Snacks",
        },
    ]

    const categories = ["All", "Weekly Special", "Popular", "Vegetarian", "Seafood", "Snacks"]
    
    const [selectedCategory, setSelectedCategory] = useState("All")
    const [searchQuery, setSearchQuery] = useState("")

    // Filter menu items based on selected category and search query
    const filteredItems = useMemo(() => {
        return menuItems.filter((item) => {
            const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
            const matchesSearch = 
                searchQuery === "" ||
                item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.description.toLowerCase().includes(searchQuery.toLowerCase())
            
            return matchesCategory && matchesSearch
        })
    }, [selectedCategory, searchQuery])

    return (
        <div className="container mx-auto px-4 py-12 md:py-16">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight font-serif text-[#7a0000]">Our Menu</h1>
                    <p className="text-muted-foreground mt-2">
                        Freshly prepared, authentic Kenyan meals delivered to you.
                    </p>
                </div>

                <div className="flex w-full md:w-auto gap-2">
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search menu..."
                            className="pl-8"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Categories */}
            <div className="flex overflow-x-auto pb-4 mb-8 gap-2 no-scrollbar">
                {categories.map((category) => (
                    <Button
                        key={category}
                        variant={selectedCategory === category ? "default" : "outline"}
                        className="whitespace-nowrap"
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </Button>
                ))}
            </div>

            {/* Menu Grid */}
            {filteredItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredItems.map((item) => (
                        <MenuCard key={item.id} item={item} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12">
                    <p className="text-muted-foreground text-lg">
                        No items found matching your criteria.
                    </p>
                </div>
            )}
        </div>
    )
}
