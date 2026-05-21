import { useQuery } from "@tanstack/react-query";
import { type Restaurant } from "@shared/schema";
import RestaurantCard from "@/components/restaurant-card";
import SearchBar from "@/components/search-bar";
import LocationInput from "@/components/location-input";
import { Skeleton } from "@/components/ui/skeleton";
import { SiSwiggy } from "react-icons/si";
import { Filter, Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

type SortOption = "rating" | "deliveryTime" | "default";
type PriceRange = "all" | "$" | "$$" | "$$$";

export default function Home() {
  const { data: restaurants, isLoading } = useQuery<Restaurant[]>({
    queryKey: ["/api/restaurants"],
  });

  const [selectedCuisine, setSelectedCuisine] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [isVegOnly, setIsVegOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState<PriceRange>("all");

  const cuisines = restaurants
    ? Array.from(new Set(restaurants.map((r) => r.cuisine)))
    : [];

  let filteredRestaurants = restaurants?.filter((r) =>
    (!selectedCuisine || r.cuisine === selectedCuisine) &&
    (maxPrice === "all" || r.priceRange.length <= maxPrice.length) &&
    (!isVegOnly || r.isVeg)
  );

  if (sortBy === "rating") {
    filteredRestaurants = filteredRestaurants?.sort((a, b) =>
      Number(b.rating) - Number(a.rating)
    );
  } else if (sortBy === "deliveryTime") {
    filteredRestaurants = filteredRestaurants?.sort((a, b) =>
      a.deliveryTime - b.deliveryTime
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-[400px] bg-gradient-to-r from-primary/90 to-primary text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')] bg-cover bg-center mix-blend-overlay opacity-20"></div>
        <div className="container mx-auto px-4 h-full flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-6">
            <SiSwiggy className="w-12 h-12" />
            <h1 className="text-5xl font-bold">Foodie</h1>
          </div>
          <p className="text-xl mb-8 max-w-2xl">
            Discover the best food & drinks from your favorite restaurants
          </p>
          <div className="flex gap-4 max-w-3xl">
            <LocationInput />
            <SearchBar />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters Section */}
        <div className="mb-8 space-y-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              <h2 className="text-lg font-semibold">Filters</h2>
            </div>

            <Select value={sortBy} onValueChange={(value: SortOption) => setSortBy(value)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">
                  <div className="flex items-center gap-2">
                    Default
                  </div>
                </SelectItem>
                <SelectItem value="rating">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4" />
                    <span>Rating</span>
                  </div>
                </SelectItem>
                <SelectItem value="deliveryTime">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>Delivery Time</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>

            <Select value={maxPrice} onValueChange={(value: PriceRange) => setMaxPrice(value)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="$">$</SelectItem>
                <SelectItem value="$$">$$</SelectItem>
                <SelectItem value="$$$">$$$</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant={isVegOnly ? "default" : "outline"}
              onClick={() => setIsVegOnly(!isVegOnly)}
              className="gap-2"
            >
              <span className="text-green-500">🥬</span>
              Veg Only
            </Button>
          </div>

          <div className="flex gap-2 flex-wrap">
            <Button
              variant={selectedCuisine === null ? "default" : "outline"}
              onClick={() => setSelectedCuisine(null)}
            >
              All Cuisines
            </Button>
            {cuisines.map((cuisine) => (
              <Button
                key={cuisine}
                variant={selectedCuisine === cuisine ? "default" : "outline"}
                onClick={() => setSelectedCuisine(cuisine)}
              >
                {cuisine}
              </Button>
            ))}
          </div>
        </div>

        {/* Restaurant Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading
            ? Array(6)
                .fill(0)
                .map((_, i) => (
                  <Skeleton key={i} className="h-[300px] rounded-lg" />
                ))
            : filteredRestaurants?.map((restaurant) => (
                <RestaurantCard
                  key={restaurant._id?.toString()}
                  restaurant={restaurant}
                />
              ))}
        </div>
      </div>
    </div>
  );
}