import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./auth";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = (req as any).user?.id ?? "demo";
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // ============================================================================
  // EATERY ROUTES
  // ============================================================================

  // Get all eateries
  app.get('/api/eateries', async (req, res) => {
    try {
      const eateries = await storage.getAllEateries();
      res.json(eateries);
    } catch (error) {
      console.error("Error fetching eateries:", error);
      res.status(500).json({ message: "Failed to fetch eateries" });
    }
  });

  // Get single eatery
  app.get('/api/eateries/:id', async (req, res) => {
    try {
      const eatery = await storage.getEatery(req.params.id);
      if (!eatery) {
        return res.status(404).json({ message: "Eatery not found" });
      }
      res.json(eatery);
    } catch (error) {
      console.error("Error fetching eatery:", error);
      res.status(500).json({ message: "Failed to fetch eatery" });
    }
  });

  // Get menu items for an eatery
  app.get('/api/eateries/:id/menu', async (req, res) => {
    try {
      const items = await storage.getMenuItemsByEatery(req.params.id);
      res.json(items);
    } catch (error) {
      console.error("Error fetching menu items:", error);
      res.status(500).json({ message: "Failed to fetch menu items" });
    }
  });

  // ============================================================================
  // ORDER ROUTES (Protected)
  // ============================================================================

  // Create order
  app.post('/api/orders', isAuthenticated, async (req: any, res) => {
    try {
      const userId = (req as any).user?.id ?? "demo";

      // Validate request body
      const orderSchema = z.object({
        eateryId: z.string(),
        items: z.array(z.object({
          menuItemId: z.string(),
          quantity: z.number().int().positive(),
          price: z.string(),
        })).min(1),
      });

      const validatedData = orderSchema.parse(req.body);

      // Calculate total
      const totalAmount = validatedData.items.reduce((sum, item) => 
        sum + (parseFloat(item.price) * item.quantity), 0
      );

      // Estimate pickup time
      const estimatedMinutes = 12 + Math.floor(
        validatedData.items.reduce((sum, item) => sum + item.quantity, 0) / 3
      );

      const pickupTime = new Date();
      pickupTime.setMinutes(pickupTime.getMinutes() + estimatedMinutes);

      // Create order
      const order = await storage.createOrder({
        userId,
        eateryId: validatedData.eateryId,
        status: 'received',
        totalAmount: totalAmount.toFixed(2),
        pickupTime,
        estimatedMinutes,
      });

      // Create order items
      const orderItemsData = validatedData.items.map(item => ({
        orderId: order.id,
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        price: item.price,
      }));

      await storage.createOrderItems(orderItemsData);

      res.json(order);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid request data", errors: error.errors });
      }
      console.error("Error creating order:", error);
      res.status(500).json({ message: "Failed to create order" });
    }
  });

  // Get order with details
  app.get('/api/orders/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = (req as any).user?.id ?? "demo";
      const order = await storage.getOrderWithDetails(req.params.id);

      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      // Verify order belongs to user
      if (order.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }

      res.json(order);
    } catch (error) {
      console.error("Error fetching order:", error);
      res.status(500).json({ message: "Failed to fetch order" });
    }
  });

  // Get user's orders
  app.get('/api/user/orders', isAuthenticated, async (req: any, res) => {
    try {
      const userId = (req as any).user?.id ?? "demo";
      const orders = await storage.getUserOrders(userId);
      res.json(orders);
    } catch (error) {
      console.error("Error fetching user orders:", error);
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
