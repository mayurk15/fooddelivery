import { useQuery } from "@tanstack/react-query";
import { type Restaurant, type MenuItem, type CartItem } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface RestaurantPageProps {
  restaurantId: string;
  cartItems: CartItem[];
  setCartItems: (items: CartItem[]) => void;
}

export default function RestaurantPage({
  restaurantId,
  cartItems,
  setCartItems,
}: RestaurantPageProps) {
  const { toast } = useToast();

  const { data: restaurant } = useQuery<Restaurant>({
    queryKey: [`/api/restaurants/${restaurantId}`],
  });

  const { data: menuItems } = useQuery<MenuItem[]>({
    queryKey: [`/api/restaurants/${restaurantId}/menu`],
  });

  const addToCart = (menuItem: MenuItem) => {
    const existingItem = cartItems.find(
      (item: CartItem) =>
        item.menuItem?._id?.toString() === menuItem._id?.toString()
    );
    
    let newCart: CartItem[];
    if (existingItem) {
      newCart = cartItems.map((item: CartItem) =>
        item.menuItem?._id?.toString() === menuItem._id?.toString()
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      newCart = [...cartItems, { menuItem, quantity: 1 }];
    }
    
    setCartItems(newCart);
    toast({
      title: "Added to cart",
      description: `${menuItem.name} has been added to your cart.`,
    });
  };

  if (!restaurant || !menuItems) return null;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">{restaurant.name}</h1>
          <p className="text-muted-foreground">
            {restaurant.cuisine} • {restaurant.priceRange} • {restaurant.deliveryTime} mins
          </p>
          <p className="text-muted-foreground">{restaurant.address}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {menuItems.map((item) => (
                <Card key={item._id?.toString()} className="p-4">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                      <p className="mt-2">₹{Number(item.price).toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      {item.isVeg && (
                        <span className="text-green-500 text-2xl">🥬</span>
                      )}
                      <Button onClick={() => addToCart(item)}>Add to Cart</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <Card className="p-4">
                <h2 className="text-xl font-semibold mb-4">Your Cart</h2>
                {cartItems.length === 0 ? (
                  <p className="text-muted-foreground">Your cart is empty</p>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={item.menuItem?._id?.toString()}
                        className="flex justify-between items-center"
                      >
                        <div>
                          <p>{item.menuItem?.name}</p>
                          <p className="text-sm text-muted-foreground">
                            ₹{Number(item.menuItem?.price).toFixed(2)} x {item.quantity}
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setCartItems(
                              cartItems.filter(
                                (i) => i.menuItem?._id?.toString() !== item.menuItem?._id?.toString()
                              )
                            )
                          }
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}