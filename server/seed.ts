import { getDB } from "./db";
import { ObjectId } from "mongodb";
import bcrypt from "bcryptjs";

export async function seedDatabase() {
  const db = await getDB();

  // Check if already seeded
  const restaurantCount = await db.collection("restaurants").countDocuments();
  if (restaurantCount > 0) {
    console.log("Database already seeded, skipping...");
    return;
  }

  console.log("🌱 Seeding database...");

  // Create sample users
  const hashedPassword = await bcrypt.hash("password123", 10);
  
  const users = [
    {
      email: "admin@foodie.com",
      password: hashedPassword,
      name: "Admin User",
      role: "admin",
      phone: "9876543210",
      address: "Admin Street, City",
      createdAt: new Date(),
    },
    {
      email: "user@foodie.com",
      password: hashedPassword,
      name: "John Doe",
      role: "user",
      phone: "9123456789",
      address: "User Avenue, City",
      createdAt: new Date(),
    },
  ];

  await db.collection("users").insertMany(users as any);
  console.log("✅ Users created");

  // Create sample restaurants
  const restaurantDocs = [
    {
      name: "Burger Palace",
      cuisine: "American",
      rating: 4.5,
      deliveryTime: 30,
      priceRange: "$$",
      imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
      address: "123 Main St, Downtown",
      isVeg: false,
    },
    {
      name: "Pizza Haven",
      cuisine: "Italian",
      rating: 4.8,
      deliveryTime: 25,
      priceRange: "$$$",
      imageUrl: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400",
      address: "456 Oak Ave, Midtown",
      isVeg: false,
    },
    {
      name: "Green Garden",
      cuisine: "Indian",
      rating: 4.3,
      deliveryTime: 35,
      priceRange: "$$",
      imageUrl: "https://images.unsplash.com/photo-1455619452474-d2be8b1ab012?w=400",
      address: "789 Green Ln, Uptown",
      isVeg: true,
    },
    {
      name: "Sushi Master",
      cuisine: "Japanese",
      rating: 4.7,
      deliveryTime: 40,
      priceRange: "$$$",
      imageUrl: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400",
      address: "321 River Rd, Riverside",
      isVeg: false,
    },
    {
      name: "Taco Fiesta",
      cuisine: "Mexican",
      rating: 4.4,
      deliveryTime: 20,
      priceRange: "$",
      imageUrl: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400",
      address: "654 Beach St, Beachside",
      isVeg: false,
    },
  ];

  const restaurantResult = await db
    .collection("restaurants")
    .insertMany(restaurantDocs as any);

  const restaurantIds = Object.values(restaurantResult.insertedIds);
  console.log("✅ Restaurants created");

  // Create sample menu items
  const menuItems: any[] = [];

  // Burger Palace menu
  menuItems.push(
    {
      restaurantId: restaurantIds[0],
      name: "Classic Burger",
      description: "Juicy beef patty with cheese and vegetables",
      price: 8.99,
      category: "Burgers",
      imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300",
      isVeg: false,
    },
    {
      restaurantId: restaurantIds[0],
      name: "Cheese Fries",
      description: "Crispy golden fries with melted cheese",
      price: 4.99,
      category: "Sides",
      imageUrl: "https://images.unsplash.com/photo-1585238341710-4b3a1a1aeb07?w=300",
      isVeg: true,
    },
    {
      restaurantId: restaurantIds[0],
      name: "Chicken Sandwich",
      description: "Grilled chicken breast sandwich with lettuce",
      price: 7.99,
      category: "Sandwiches",
      imageUrl: "https://images.unsplash.com/photo-1562547256-fa631fefb5f8?w=300",
      isVeg: false,
    }
  );

  // Pizza Haven menu
  menuItems.push(
    {
      restaurantId: restaurantIds[1],
      name: "Margherita Pizza",
      description: "Classic pizza with tomato, mozzarella, and basil",
      price: 11.99,
      category: "Pizza",
      imageUrl: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=300",
      isVeg: true,
    },
    {
      restaurantId: restaurantIds[1],
      name: "Pepperoni Pizza",
      description: "Delicious pizza topped with pepperoni slices",
      price: 12.99,
      category: "Pizza",
      imageUrl: "https://images.unsplash.com/photo-1628840042765-356cda07f4ee?w=300",
      isVeg: false,
    },
    {
      restaurantId: restaurantIds[1],
      name: "Garlic Bread",
      description: "Crispy bread with garlic and herbs",
      price: 4.99,
      category: "Sides",
      imageUrl: "https://images.unsplash.com/photo-1599599810694-b3557618636c?w=300",
      isVeg: true,
    }
  );

  // Green Garden menu
  menuItems.push(
    {
      restaurantId: restaurantIds[2],
      name: "Butter Chicken",
      description: "Tender chicken in creamy tomato sauce",
      price: 12.99,
      category: "Curries",
      imageUrl: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300",
      isVeg: false,
    },
    {
      restaurantId: restaurantIds[2],
      name: "Paneer Tikka",
      description: "Marinated cottage cheese grilled to perfection",
      price: 10.99,
      category: "Appetizers",
      imageUrl: "https://images.unsplash.com/photo-1585867741668-629afb8c9644?w=300",
      isVeg: true,
    },
    {
      restaurantId: restaurantIds[2],
      name: "Biryani",
      description: "Fragrant rice with spices and vegetables",
      price: 11.99,
      category: "Rice Dishes",
      imageUrl: "https://images.unsplash.com/photo-1631290736597-404101aeb3d1?w=300",
      isVeg: true,
    }
  );

  // Sushi Master menu
  menuItems.push(
    {
      restaurantId: restaurantIds[3],
      name: "California Roll",
      description: "Rice, crab, avocado and cucumber",
      price: 9.99,
      category: "Rolls",
      imageUrl: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300",
      isVeg: false,
    },
    {
      restaurantId: restaurantIds[3],
      name: "Veggie Roll",
      description: "Cucumber, avocado, pickled radish",
      price: 7.99,
      category: "Rolls",
      imageUrl: "https://images.unsplash.com/photo-1617196034183-421b5b6bd62e?w=300",
      isVeg: true,
    },
    {
      restaurantId: restaurantIds[3],
      name: "Salmon Nigiri",
      description: "Fresh salmon on rice",
      price: 10.99,
      category: "Nigiri",
      imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=300",
      isVeg: false,
    }
  );

  // Taco Fiesta menu
  menuItems.push(
    {
      restaurantId: restaurantIds[4],
      name: "Beef Tacos",
      description: "3 tacos with seasoned beef and toppings",
      price: 8.99,
      category: "Tacos",
      imageUrl: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=300",
      isVeg: false,
    },
    {
      restaurantId: restaurantIds[4],
      name: "Veggie Tacos",
      description: "3 tacos with grilled vegetables",
      price: 7.99,
      category: "Tacos",
      imageUrl: "https://images.unsplash.com/photo-1599599810694-b3557618636c?w=300",
      isVeg: true,
    },
    {
      restaurantId: restaurantIds[4],
      name: "Nachos",
      description: "Crispy tortilla chips with cheese and jalapeños",
      price: 6.99,
      category: "Appetizers",
      imageUrl: "https://images.unsplash.com/photo-1535024066848-e6ee99c4b295?w=300",
      isVeg: true,
    }
  );

  await db.collection("menuItems").insertMany(menuItems);
  console.log("✅ Menu items created");

  console.log("🎉 Database seeded successfully!");
  console.log("\n📝 Login Credentials:");
  console.log("   Admin: admin@foodie.com / password123");
  console.log("   User: user@foodie.com / password123");
}
