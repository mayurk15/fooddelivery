import { Switch, Route, useLocation } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { useState, useEffect } from "react";
import { type CartItem } from "@shared/schema";
import Navbar from "@/components/navbar";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Restaurant from "@/pages/restaurant";
import Checkout from "@/pages/checkout";
import Cart from "@/pages/cart";
import Orders from "@/pages/orders";
import Login from "@/pages/login";
import AdminPanel from "@/pages/admin-panel";

function Router() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Check if user is already logged in
    fetchCurrentUser();
  }, []);

  const fetchCurrentUser = async () => {
    try {
      const response = await fetch("/api/auth/me", { credentials: "include" });
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      }
    } catch (error) {
      console.error("Failed to fetch user:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
      setUser(null);
      setCartItems([]);
      setLocation("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <Switch>
          <Route path="/login" component={Login} />
          <Route path="/*" component={Login} />
        </Switch>
        <Toaster />
      </>
    );
  }

  if (user.role === "admin") {
    return (
      <>
        <Switch>
          <Route path="/admin" component={AdminPanel} />
          <Route path="/admin/*">
            {() => <AdminPanel user={user} onLogout={handleLogout} />}
          </Route>
          <Route component={NotFound} />
        </Switch>
        <Toaster />
      </>
    );
  }

  return (
    <>
      <Navbar cartItems={cartItems} user={user} onLogout={handleLogout} />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/restaurant/:id">
          {(params) => (
            <Restaurant
              restaurantId={params.id}
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          )}
        </Route>
        <Route path="/cart">
          {() => <Cart items={cartItems} setItems={setCartItems} />}
        </Route>
        <Route path="/checkout">
          {() => <Checkout cartItems={cartItems} setCartItems={setCartItems} user={user} />}
        </Route>
        <Route path="/orders" component={Orders} />
        <Route component={NotFound} />
      </Switch>
      <Toaster />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
    </QueryClientProvider>
  );
}

export default App;