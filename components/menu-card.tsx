"use client"

import Image from "next/image"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/context/cart-context"

interface MenuItem {
    id: string
    name: string
    description: string
    price: number
    image_url: string
    category: string
}

interface MenuCardProps {
    item: MenuItem
}

export function MenuCard({ item }: MenuCardProps) {
    const { addItem } = useCart()
    // const { toast } = useToast() // Uncomment when toast is added

    const handleAddToCart = () => {
        addItem(item)
        // toast({
        //   title: "Added to cart",
        //   description: `${item.name} has been added to your cart.`,
        // })
        alert(`Added ${item.name} to cart!`) // Temporary feedback
    }

    return (
        <Card className="overflow-hidden flex flex-col h-full group hover:shadow-lg transition-shadow">
            <div className="relative h-48 w-full overflow-hidden">
                <Image
                    src={item.image_url || "/placeholder-food.jpg"} // Fallback image
                    alt={item.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                />
                <Badge className="absolute top-2 right-2 bg-primary/90 hover:bg-primary">
                    {item.category}
                </Badge>
            </div>
            <CardHeader className="p-4">
                <div className="flex justify-between items-start">
                    <CardTitle className="text-lg font-bold line-clamp-1">{item.name}</CardTitle>
                    <span className="font-bold text-primary">KES {item.price}</span>
                </div>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex-1">
                <p className="text-sm text-muted-foreground line-clamp-2">
                    {item.description}
                </p>
            </CardContent>
            <CardFooter className="p-4 pt-0">
                <Button className="w-full gap-2" onClick={handleAddToCart}>
                    <Plus className="h-4 w-4" /> Add to Cart
                </Button>
            </CardFooter>
        </Card>
    )
}
