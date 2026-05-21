import { useLocation } from "wouter";
import { type CartItem } from "@shared/schema";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface CartProps {
  items: CartItem[];
  setItems: (items: CartItem[]) => void;
}

export default function Cart({ items, setItems }: CartProps) {
  const [, setLocation] = useLocation();

  const total = items.reduce(
    (sum, item) => sum + Number(item.menuItem?.price || 0) * item.quantity,
    0
  );

  const updateQuantity = (itemId: string, delta: number) => {
    setItems(
      items
        .map((item) => {
          if (item.menuItem?._id?.toString() === itemId) {
            return { ...item, quantity: Math.max(0, item.quantity + delta) };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle>Your Cart</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.length === 0 ? (
          <p className="text-center text-muted-foreground">Your cart is empty</p>
        ) : (
          items.map((item) => (
            <div key={item.menuItem?._id?.toString()} className="flex justify-between items-center">
              <div>
                <p className="font-medium">{item.menuItem?.name}</p>
                <p className="text-sm text-muted-foreground">
                  ₹{Number(item.menuItem?.price).toFixed(2)} x {item.quantity}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => updateQuantity(item.menuItem?._id?.toString() || "", -1)}
                >
                  -
                </Button>
                <span>{item.quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => updateQuantity(item.menuItem?._id?.toString() || "", 1)}
                >
                  +
                </Button>
              </div>
            </div>
          ))
        )}
      </CardContent>
      <CardFooter className="flex-col gap-4">
        <div className="flex justify-between w-full">
          <span className="font-semibold">Total:</span>
          <span className="font-semibold">${total.toFixed(2)}</span>
        </div>
        <Button
          className="w-full"
          disabled={items.length === 0}
          onClick={() => setLocation("/checkout")}
        >
          Proceed to Checkout
        </Button>
      </CardFooter>
    </Card>
  );
}