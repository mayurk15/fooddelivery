import { Link, useLocation } from "wouter";
import { SiSwiggy } from "react-icons/si";
import { ShoppingCart, LogOut, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type CartItem } from "@shared/schema";

interface NavbarProps {
  cartItems?: CartItem[];
  user?: any;
  onLogout?: () => void;
}

export default function Navbar({ cartItems, user, onLogout }: NavbarProps) {
  const [location] = useLocation();
  const itemCount = cartItems?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center px-4">
        <Link href="/" className="flex items-center gap-2 mr-8">
          <SiSwiggy className="w-8 h-8" />
          <span className="text-xl font-bold">Foodie</span>
        </Link>

        <div className="flex-1" />

        {user && (
          <div className="flex items-center gap-4">
            <div className="text-sm">
              <p className="font-semibold">{user.name}</p>
              <p className="text-gray-600 text-xs capitalize">{user.role}</p>
            </div>

            <Link href="/orders">
              <Button variant="outline" size="icon" title="My Orders">
                <Package className="h-5 w-5" />
              </Button>
            </Link>

            <Link href="/cart">
              <Button variant="outline" size="icon" className="relative" title="Cart">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Button>
            </Link>

            <Button
              variant="outline"
              size="icon"
              onClick={onLogout}
              title="Logout"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}

