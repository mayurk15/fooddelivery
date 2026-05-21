import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Restaurant {
  _id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: number;
  priceRange: string;
  imageUrl: string;
  address: string;
  isVeg: boolean;
}

interface MenuItem {
  _id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  isVeg: boolean;
}

interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  address?: string;
  role: string;
  createdAt?: string;
}

interface Order {
  _id: string;
  userId: string;
  restaurantId: string;
  items: any[];
  total: number;
  status: string;
  address: string;
  name: string;
  phone: string;
  createdAt?: string;
}

export default function AdminPanel(props?: any) {
  const { onLogout, user } = props || {};
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  // Form states
  const [restaurantForm, setRestaurantForm] = useState({
    name: "",
    cuisine: "",
    rating: 4.5,
    deliveryTime: 30,
    priceRange: "$$",
    imageUrl: "",
    address: "",
    isVeg: false,
  });

  const [menuItemForm, setMenuItemForm] = useState({
    restaurantId: "",
    name: "",
    description: "",
    price: 0,
    category: "",
    imageUrl: "",
    isVeg: false,
  });

  useEffect(() => {
    fetchRestaurants();
    fetchMenuItems();
    fetchUsers();
    fetchOrders();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await fetch("/api/restaurants", { credentials: "include" });
      if (response.ok) {
        const data = await response.json();
        setRestaurants(data);
      }
    } catch (error) {
      console.error("Failed to fetch restaurants:", error);
    }
  };

  const fetchMenuItems = async () => {
    try {
      setMenuItems([]);
      for (const restaurant of restaurants) {
        const response = await fetch(`/api/restaurants/${restaurant._id}/menu`, { credentials: "include" });
        if (response.ok) {
          const items = await response.json();
          setMenuItems((prev) => [...prev, ...items]);
        }
      }
    } catch (error) {
      console.error("Failed to fetch menu items:", error);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await fetch("/api/admin/users", { credentials: "include" });
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      }
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await fetch("/api/admin/orders", { credentials: "include" });
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
      }
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    }
  };

  const handleAddRestaurant = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/restaurants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(restaurantForm),
        credentials: "include",
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message);
      }

      toast({
        title: "Success",
        description: "Restaurant added successfully",
      });

      setRestaurantForm({
        name: "",
        cuisine: "",
        rating: 4.5,
        deliveryTime: 30,
        priceRange: "$$",
        imageUrl: "",
        address: "",
        isVeg: false,
      });

      fetchRestaurants();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRestaurant = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this restaurant?")) return;

    try {
      const response = await fetch(`/api/admin/restaurants/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to delete restaurant");
      }

      toast({
        title: "Success",
        description: "Restaurant deleted successfully",
      });

      fetchRestaurants();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleAddMenuItem = async () => {
    if (!menuItemForm.restaurantId) {
      toast({
        title: "Error",
        description: "Please select a restaurant",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/admin/menu-items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...menuItemForm,
          price: parseFloat(String(menuItemForm.price)),
        }),
        credentials: "include",
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message);
      }

      toast({
        title: "Success",
        description: "Menu item added successfully",
      });

      setMenuItemForm({
        restaurantId: "",
        name: "",
        description: "",
        price: 0,
        category: "",
        imageUrl: "",
        isVeg: false,
      });

      fetchMenuItems();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMenuItem = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this menu item?")) return;

    try {
      const response = await fetch(`/api/admin/menu-items/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to delete menu item");
      }

      toast({
        title: "Success",
        description: "Menu item deleted successfully",
      });

      fetchMenuItems();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/admin/orders/${orderId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to update order status");
      }

      toast({
        title: "Success",
        description: "Order status updated",
      });

      fetchOrders();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleLogout = async () => {
    await onLogout();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
            <p className="text-gray-600">Manage restaurants, menu items, and orders</p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            Logout
          </Button>
        </div>

        <Tabs defaultValue="restaurants" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="restaurants">Restaurants</TabsTrigger>
            <TabsTrigger value="menu-items">Menu Items</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="orders">Activity</TabsTrigger>
          </TabsList>

          {/* Restaurants Tab */}
          <TabsContent value="restaurants">
            <Card>
              <CardHeader>
                <CardTitle>Manage Restaurants</CardTitle>
                <CardDescription>Add, edit, or remove restaurants</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-pink-600 hover:bg-pink-700">Add New Restaurant</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Add Restaurant</DialogTitle>
                      <DialogDescription>Fill in the details for the new restaurant</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Restaurant Name</Label>
                        <Input
                          value={restaurantForm.name}
                          onChange={(e) =>
                            setRestaurantForm({ ...restaurantForm, name: e.target.value })
                          }
                          placeholder="Enter restaurant name"
                        />
                      </div>
                      <div>
                        <Label>Cuisine</Label>
                        <Input
                          value={restaurantForm.cuisine}
                          onChange={(e) =>
                            setRestaurantForm({ ...restaurantForm, cuisine: e.target.value })
                          }
                          placeholder="e.g., Italian, Indian, etc."
                        />
                      </div>
                      <div>
                        <Label>Rating</Label>
                        <Input
                          type="number"
                          min="0"
                          max="5"
                          step="0.1"
                          value={restaurantForm.rating}
                          onChange={(e) =>
                            setRestaurantForm({
                              ...restaurantForm,
                              rating: parseFloat(e.target.value),
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label>Delivery Time (minutes)</Label>
                        <Input
                          type="number"
                          value={restaurantForm.deliveryTime}
                          onChange={(e) =>
                            setRestaurantForm({
                              ...restaurantForm,
                              deliveryTime: parseInt(e.target.value),
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label>Price Range</Label>
                        <Input
                          value={restaurantForm.priceRange}
                          onChange={(e) =>
                            setRestaurantForm({
                              ...restaurantForm,
                              priceRange: e.target.value,
                            })
                          }
                          placeholder="e.g., $$, $$$"
                        />
                      </div>
                      <div>
                        <Label>Image URL</Label>
                        <Input
                          value={restaurantForm.imageUrl}
                          onChange={(e) =>
                            setRestaurantForm({
                              ...restaurantForm,
                              imageUrl: e.target.value,
                            })
                          }
                          placeholder="https://..."
                        />
                      </div>
                      <div>
                        <Label>Address</Label>
                        <Textarea
                          value={restaurantForm.address}
                          onChange={(e) =>
                            setRestaurantForm({
                              ...restaurantForm,
                              address: e.target.value,
                            })
                          }
                          placeholder="Enter restaurant address"
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="isVeg"
                          checked={restaurantForm.isVeg}
                          onChange={(e) =>
                            setRestaurantForm({
                              ...restaurantForm,
                              isVeg: e.target.checked,
                            })
                          }
                        />
                        <Label htmlFor="isVeg" className="font-normal cursor-pointer">
                          Vegetarian only
                        </Label>
                      </div>
                      <Button
                        onClick={handleAddRestaurant}
                        disabled={loading}
                        className="w-full bg-pink-600 hover:bg-pink-700"
                      >
                        {loading ? "Adding..." : "Add Restaurant"}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <div className="grid gap-4">
                  {restaurants.map((restaurant) => (
                    <Card key={restaurant._id}>
                      <CardContent className="pt-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="font-bold text-lg">{restaurant.name}</h3>
                            <p className="text-sm text-gray-600">{restaurant.cuisine}</p>
                            <p className="text-sm text-gray-600">{restaurant.address}</p>
                            <div className="flex gap-4 mt-2 text-sm">
                              <span>⭐ {restaurant.rating}</span>
                              <span>⏱️ {restaurant.deliveryTime}min</span>
                              <span>{restaurant.priceRange}</span>
                              {restaurant.isVeg && <span>🥗 Veg</span>}
                            </div>
                          </div>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteRestaurant(restaurant._id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Menu Items Tab */}
          <TabsContent value="menu-items">
            <Card>
              <CardHeader>
                <CardTitle>Manage Menu Items</CardTitle>
                <CardDescription>Add or remove food items from restaurants</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="bg-pink-600 hover:bg-pink-700">Add Menu Item</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Add Menu Item</DialogTitle>
                      <DialogDescription>Create a new food item</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Select Restaurant</Label>
                        <select
                          value={menuItemForm.restaurantId}
                          onChange={(e) =>
                            setMenuItemForm({
                              ...menuItemForm,
                              restaurantId: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        >
                          <option value="">-- Select a restaurant --</option>
                          {restaurants.map((r) => (
                            <option key={r._id} value={r._id}>
                              {r.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <Label>Item Name</Label>
                        <Input
                          value={menuItemForm.name}
                          onChange={(e) =>
                            setMenuItemForm({
                              ...menuItemForm,
                              name: e.target.value,
                            })
                          }
                          placeholder="e.g., Margherita Pizza"
                        />
                      </div>
                      <div>
                        <Label>Description</Label>
                        <Textarea
                          value={menuItemForm.description}
                          onChange={(e) =>
                            setMenuItemForm({
                              ...menuItemForm,
                              description: e.target.value,
                            })
                          }
                          placeholder="Enter item description"
                        />
                      </div>
                      <div>
                        <Label>Price</Label>
                        <Input
                          type="number"
                          value={menuItemForm.price}
                          onChange={(e) =>
                            setMenuItemForm({
                              ...menuItemForm,
                              price: parseFloat(e.target.value),
                            })
                          }
                          placeholder="0.00"
                        />
                      </div>
                      <div>
                        <Label>Category</Label>
                        <Input
                          value={menuItemForm.category}
                          onChange={(e) =>
                            setMenuItemForm({
                              ...menuItemForm,
                              category: e.target.value,
                            })
                          }
                          placeholder="e.g., Pizza, Appetizer"
                        />
                      </div>
                      <div>
                        <Label>Image URL</Label>
                        <Input
                          value={menuItemForm.imageUrl}
                          onChange={(e) =>
                            setMenuItemForm({
                              ...menuItemForm,
                              imageUrl: e.target.value,
                            })
                          }
                          placeholder="https://..."
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="itemIsVeg"
                          checked={menuItemForm.isVeg}
                          onChange={(e) =>
                            setMenuItemForm({
                              ...menuItemForm,
                              isVeg: e.target.checked,
                            })
                          }
                        />
                        <Label htmlFor="itemIsVeg" className="font-normal cursor-pointer">
                          Vegetarian
                        </Label>
                      </div>
                      <Button
                        onClick={handleAddMenuItem}
                        disabled={loading}
                        className="w-full bg-pink-600 hover:bg-pink-700"
                      >
                        {loading ? "Adding..." : "Add Item"}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <div className="grid gap-4">
                  {menuItems.map((item) => (
                    <Card key={item._id}>
                      <CardContent className="pt-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="font-bold">{item.name}</h3>
                            <p className="text-sm text-gray-600">{item.description}</p>
                            <div className="flex gap-4 mt-2 text-sm">
                              <span>₹{item.price}</span>
                              <span>{item.category}</span>
                              {item.isVeg && <span>🥗</span>}
                            </div>
                          </div>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteMenuItem(item._id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>Users</CardTitle>
                <CardDescription>View all registered users</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Address</TableHead>
                      <TableHead>Joined</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.filter(u => u.role === "user").map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.phone || "-"}</TableCell>
                        <TableCell>{user.address || "-"}</TableCell>
                        <TableCell>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "-"}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Activity & Orders</CardTitle>
                <CardDescription>View and manage all orders</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orders.map((order) => (
                    <Card key={order._id}>
                      <CardContent className="pt-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="font-bold">{order.name}</h3>
                            <p className="text-sm text-gray-600">{order.phone}</p>
                            <p className="text-sm text-gray-600">{order.address}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold">₹{order.total}</p>
                            <p className="text-sm text-gray-600">
                              {order.createdAt ? new Date(order.createdAt).toLocaleString() : "-"}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            value={order.status}
                            onChange={(e) =>
                              handleUpdateOrderStatus(order._id, e.target.value)
                            }
                            className="px-3 py-1 border border-gray-300 rounded text-sm"
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="preparing">Preparing</option>
                            <option value="on-the-way">On the way</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                          <span className="text-sm font-medium">
                            {order.status === "delivered" && "✅"}
                            {order.status === "cancelled" && "❌"}
                            {!["delivered", "cancelled"].includes(order.status) && "⏳"}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
