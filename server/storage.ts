import { type Restaurant, type MenuItem, type Order, type InsertRestaurant, type InsertMenuItem, type InsertOrder, type User, type InsertUser } from "@shared/schema";
import { getDB } from "./db";
import { ObjectId } from "mongodb";

export interface IStorage {
  // Auth
  createUser(user: InsertUser): Promise<User>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserById(id: string): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;

  // Restaurants
  getRestaurants(): Promise<Restaurant[]>;
  getRestaurant(id: string): Promise<Restaurant | undefined>;
  createRestaurant(restaurant: InsertRestaurant): Promise<Restaurant>;
  updateRestaurant(id: string, restaurant: Partial<InsertRestaurant>): Promise<Restaurant | undefined>;
  deleteRestaurant(id: string): Promise<boolean>;

  // Menu Items
  getMenuItems(restaurantId: string): Promise<MenuItem[]>;
  createMenuItem(menuItem: InsertMenuItem): Promise<MenuItem>;
  updateMenuItem(id: string, menuItem: Partial<InsertMenuItem>): Promise<MenuItem | undefined>;
  deleteMenuItem(id: string): Promise<boolean>;

  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
  getUserOrders(userId: string): Promise<Order[]>;
  getAllOrders(): Promise<Order[]>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
}

export class DatabaseStorage implements IStorage {
  // Auth methods
  async createUser(user: InsertUser): Promise<User> {
    const db = await getDB();
    const result = await db
      .collection("users")
      .insertOne({
        ...user,
        createdAt: new Date(),
      } as any);
    return {
      ...user,
      _id: result.insertedId,
      createdAt: new Date(),
    } as User;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const db = await getDB();
    const user = await db
      .collection<User>("users")
      .findOne({ email });
    return user || undefined;
  }

  async getUserById(id: string): Promise<User | undefined> {
    const db = await getDB();
    const user = await db
      .collection<User>("users")
      .findOne({ _id: new ObjectId(id) });
    return user || undefined;
  }

  async getAllUsers(): Promise<User[]> {
    const db = await getDB();
    const users = await db
      .collection<User>("users")
      .find({})
      .toArray();
    return users;
  }

  async getRestaurants(): Promise<Restaurant[]> {
    const db = await getDB();
    const restaurants = await db
      .collection<Restaurant>("restaurants")
      .find({})
      .toArray();
    return restaurants;
  }

  async getRestaurant(id: string): Promise<Restaurant | undefined> {
    const db = await getDB();
    const restaurant = await db
      .collection<Restaurant>("restaurants")
      .findOne({ _id: new ObjectId(id) });
    return restaurant || undefined;
  }

  async createRestaurant(restaurant: InsertRestaurant): Promise<Restaurant> {
    const db = await getDB();
    const result = await db
      .collection("restaurants")
      .insertOne(restaurant as any);
    return {
      ...restaurant,
      _id: result.insertedId,
    } as Restaurant;
  }

  async updateRestaurant(id: string, restaurant: Partial<InsertRestaurant>): Promise<Restaurant | undefined> {
    const db = await getDB();
    const result = await db
      .collection<Restaurant>("restaurants")
      .findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: restaurant },
        { returnDocument: "after" }
      ) as any;
    return result?.value || result || undefined;
  }

  async deleteRestaurant(id: string): Promise<boolean> {
    const db = await getDB();
    const result = await db
      .collection("restaurants")
      .deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }

  async getMenuItems(restaurantId: string): Promise<MenuItem[]> {
    const db = await getDB();
    const menuItems = await db
      .collection<MenuItem>("menuItems")
      .find({ restaurantId: new ObjectId(restaurantId) })
      .toArray();
    return menuItems;
  }

  async createMenuItem(menuItem: InsertMenuItem): Promise<MenuItem> {
    const db = await getDB();
    const result = await db
      .collection("menuItems")
      .insertOne(menuItem as any);
    return {
      ...menuItem,
      _id: result.insertedId,
    } as MenuItem;
  }

  async updateMenuItem(id: string, menuItem: Partial<InsertMenuItem>): Promise<MenuItem | undefined> {
    const db = await getDB();
    const result = await db
      .collection<MenuItem>("menuItems")
      .findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: menuItem },
        { returnDocument: "after" }
      ) as any;
    return result?.value || result || undefined;
  }

  async deleteMenuItem(id: string): Promise<boolean> {
    const db = await getDB();
    const result = await db
      .collection("menuItems")
      .deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const db = await getDB();
    const result = await db
      .collection("orders")
      .insertOne({
        ...order,
        createdAt: new Date(),
        updatedAt: new Date(),
      } as any);
    return {
      ...order,
      _id: result.insertedId,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as Order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const db = await getDB();
    const order = await db
      .collection<Order>("orders")
      .findOne({ _id: new ObjectId(id) });
    return order || undefined;
  }

  async getUserOrders(userId: string): Promise<Order[]> {
    const db = await getDB();
    const orders = await db
      .collection<Order>("orders")
      .find({ userId: new ObjectId(userId) })
      .sort({ createdAt: -1 })
      .toArray();
    return orders;
  }

  async getAllOrders(): Promise<Order[]> {
    const db = await getDB();
    const orders = await db
      .collection<Order>("orders")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    return orders;
  }

  async updateOrderStatus(id: string, status: "pending" | "confirmed" | "preparing" | "on-the-way" | "delivered" | "cancelled"): Promise<Order | undefined> {
    const db = await getDB();
    const result = await db
      .collection<Order>("orders")
      .findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: { status, updatedAt: new Date() } },
        { returnDocument: "after" }
      ) as any;
    return result?.value || result || undefined;
  }
}

export const storage = new DatabaseStorage();