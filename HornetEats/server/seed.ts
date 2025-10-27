import { db } from "./db";
import { eateries, menuItems } from "@shared/schema";

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // Create eateries
    const [buzzEatery, roundTableEatery, hornetsNestEatery] = await db
      .insert(eateries)
      .values([
        {
          name: "The Buzz",
          description: "Fresh coffee, smoothies, and quick bites",
          location: "Library Building, 1st Floor",
          isOpen: true,
          waitTime: "low",
          openHours: "7:00 AM - 8:00 PM",
          imageUrl: null,
          logoUrl: null,
        },
        {
          name: "Round Table Pizza",
          description: "Classic pizzas and Italian favorites",
          location: "University Union, 2nd Floor",
          isOpen: true,
          waitTime: "medium",
          openHours: "11:00 AM - 9:00 PM",
          imageUrl: null,
          logoUrl: null,
        },
        {
          name: "The Hornet's Nest",
          description: "Full-service dining with daily specials",
          location: "Dining Commons, Main Level",
          isOpen: true,
          waitTime: "high",
          openHours: "7:00 AM - 10:00 PM",
          imageUrl: null,
          logoUrl: null,
        },
      ])
      .returning();

    console.log("✅ Created eateries");

    // Create menu items for The Buzz
    await db.insert(menuItems).values([
      {
        eateryId: buzzEatery.id,
        name: "Iced Latte",
        description: "Cold brew espresso with milk over ice",
        price: "4.50",
        category: "Drinks",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: buzzEatery.id,
        name: "Cappuccino",
        description: "Espresso with steamed milk foam",
        price: "4.00",
        category: "Drinks",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: buzzEatery.id,
        name: "Green Smoothie",
        description: "Spinach, banana, mango, and almond milk",
        price: "5.50",
        category: "Drinks",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: buzzEatery.id,
        name: "Croissant Sandwich",
        description: "Egg, cheese, and bacon on a buttery croissant",
        price: "6.95",
        category: "Sandwiches",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: buzzEatery.id,
        name: "Avocado Toast",
        description: "Smashed avocado on sourdough with everything seasoning",
        price: "7.50",
        category: "Sandwiches",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: buzzEatery.id,
        name: "Blueberry Muffin",
        description: "Fresh baked daily with real blueberries",
        price: "3.50",
        category: "Pastries",
        isAvailable: true,
        imageUrl: null,
      },
    ]);

    // Create menu items for Round Table Pizza
    await db.insert(menuItems).values([
      {
        eateryId: roundTableEatery.id,
        name: "Pepperoni Pizza",
        description: "Classic pepperoni with mozzarella cheese",
        price: "9.95",
        category: "Pizza",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: roundTableEatery.id,
        name: "Veggie Supreme",
        description: "Bell peppers, mushrooms, olives, and onions",
        price: "10.95",
        category: "Pizza",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: roundTableEatery.id,
        name: "Meat Lovers",
        description: "Pepperoni, sausage, ham, and bacon",
        price: "12.95",
        category: "Pizza",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: roundTableEatery.id,
        name: "Caesar Salad",
        description: "Romaine lettuce with parmesan and croutons",
        price: "7.50",
        category: "Salads",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: roundTableEatery.id,
        name: "Garlic Bread",
        description: "Toasted with garlic butter and herbs",
        price: "4.95",
        category: "Sides",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: roundTableEatery.id,
        name: "Fountain Drink",
        description: "Choice of soda",
        price: "2.50",
        category: "Drinks",
        isAvailable: true,
        imageUrl: null,
      },
    ]);

    // Create menu items for The Hornet's Nest
    await db.insert(menuItems).values([
      {
        eateryId: hornetsNestEatery.id,
        name: "Breakfast Burrito",
        description: "Scrambled eggs, cheese, salsa, and choice of meat",
        price: "8.95",
        category: "Breakfast",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: hornetsNestEatery.id,
        name: "Pancake Stack",
        description: "Three fluffy pancakes with butter and syrup",
        price: "6.95",
        category: "Breakfast",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: hornetsNestEatery.id,
        name: "Classic Burger",
        description: "1/4 lb beef patty with lettuce, tomato, and onion",
        price: "9.50",
        category: "Entrees",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: hornetsNestEatery.id,
        name: "Grilled Chicken Bowl",
        description: "Rice, grilled chicken, veggies, and teriyaki sauce",
        price: "10.95",
        category: "Bowls",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: hornetsNestEatery.id,
        name: "Fish Tacos",
        description: "Two grilled fish tacos with cabbage slaw",
        price: "11.50",
        category: "Entrees",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: hornetsNestEatery.id,
        name: "French Fries",
        description: "Crispy golden fries",
        price: "3.95",
        category: "Sides",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: hornetsNestEatery.id,
        name: "Iced Tea",
        description: "Fresh brewed sweet or unsweet",
        price: "2.50",
        category: "Drinks",
        isAvailable: true,
        imageUrl: null,
      },
      {
        eateryId: hornetsNestEatery.id,
        name: "Chocolate Brownie",
        description: "Warm fudge brownie with vanilla ice cream",
        price: "4.95",
        category: "Desserts",
        isAvailable: true,
        imageUrl: null,
      },
    ]);

    console.log("✅ Created menu items");
    console.log("🎉 Seeding completed successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }

  process.exit(0);
}

seed();
