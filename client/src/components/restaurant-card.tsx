import { Link } from "wouter";
import { type Restaurant } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Clock, Star, DollarSign, Utensils } from "lucide-react";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const restaurantId = (restaurant._id as any)?.toString() || restaurant._id;

  return (
    <Link href={`/restaurant/${restaurantId}`}>
      <Card className="cursor-pointer hover:shadow-lg transition-all duration-300 group">
        <AspectRatio ratio={16 / 9}>
          <img
            src={restaurant.imageUrl}
            alt={restaurant.name}
            className="object-cover w-full h-full rounded-t-lg group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
              <Star className="w-4 h-4 mr-1 text-yellow-400" />
              {restaurant.rating}
            </Badge>
          </div>
        </AspectRatio>
        <CardContent className="p-4">
          <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
            {restaurant.name}
          </h3>
          <div className="flex items-center gap-2 text-muted-foreground text-sm mt-2">
            <Utensils className="w-4 h-4" />
            <span>{restaurant.cuisine}</span>
          </div>
          <div className="flex items-center gap-4 mt-3 text-sm">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{restaurant.deliveryTime} mins</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <DollarSign className="w-4 h-4" />
              <span>{restaurant.priceRange}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}