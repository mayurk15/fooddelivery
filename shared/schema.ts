import { z } from "zod";
import { ObjectId } from "mongodb";

// User/Auth schemas
export const userSchema = z.object({
  _id: z.instanceof(ObjectId).optional(),
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1),
  role: z.enum(["user", "admin"]),
  phone: z.string().optional(),
  address: z.string().optional(),
  createdAt: z.date().optional(),
});

export const insertUserSchema = userSchema.omit({ _id: true, createdAt: true });
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

// Zod schemas for validation
export const restaurantSchema = z.object({
  _id: z.instanceof(ObjectId).optional(),
  name: z.string().min(1),
  cuisine: z.string().min(1),
  rating: z.number().min(0).max(5),
  deliveryTime: z.number().min(0),
  priceRange: z.string().min(1),
  imageUrl: z.string().url(),
  address: z.string().min(1),
  isVeg: z.boolean().default(false),
});

export const menuItemSchema = z.object({
  _id: z.instanceof(ObjectId).optional(),
  restaurantId: z.instanceof(ObjectId),
  name: z.string().min(1),
  description: z.string().min(1),
  price: z.number().min(0),
  category: z.string().min(1),
  imageUrl: z.string().url(),
  isVeg: z.boolean(),
});

export const orderSchema = z.object({
  _id: z.instanceof(ObjectId).optional(),
  userId: z.instanceof(ObjectId),
  items: z.array(z.object({
    menuItem: menuItemSchema.optional(),
    quantity: z.number().min(1),
  })),
  total: z.number().min(0),
  status: z.enum(["pending", "confirmed", "preparing", "on-the-way", "delivered", "cancelled"]),
  address: z.string().min(1),
  restaurantId: z.instanceof(ObjectId),
  name: z.string().min(1),
  phone: z.string().min(1),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export const insertRestaurantSchema = restaurantSchema.omit({ _id: true });
export const insertMenuItemSchema = menuItemSchema.omit({ _id: true });
export const insertOrderSchema = orderSchema.omit({ _id: true });

// TypeScript types
export type User = z.infer<typeof userSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type LoginRequest = z.infer<typeof loginSchema>;
export type Restaurant = z.infer<typeof restaurantSchema>;
export type MenuItem = z.infer<typeof menuItemSchema>;
export type Order = z.infer<typeof orderSchema>;
export type InsertRestaurant = z.infer<typeof insertRestaurantSchema>;
export type InsertMenuItem = z.infer<typeof insertMenuItemSchema>;
export type InsertOrder = z.infer<typeof insertOrderSchema>;

export type CartItem = {
  menuItem: MenuItem;
  quantity: number;
};