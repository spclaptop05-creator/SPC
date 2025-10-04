import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { Server as SocketIOServer } from "socket.io";
import bcrypt from "bcrypt";
import { storage } from "./storage";
import { 
  insertUserSchema, 
  insertBookingSchema, 
  insertServiceReportSchema,
  insertNotificationSchema 
} from "@shared/schema";
import { z } from "zod";

interface AuthRequest extends Request {
  user?: { id: string; role: string };
}

const authenticatedSessions = new Map<string, { id: string; role: string }>();

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  app.use((req: AuthRequest, res, next) => {
    const sessionId = req.headers["x-session-id"] as string;
    if (sessionId && authenticatedSessions.has(sessionId)) {
      req.user = authenticatedSessions.get(sessionId);
    }
    next();
  });

  app.post("/api/auth/register", async (req: Request, res: Response) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const existingUser = await storage.getUserByEmail(userData.email);
      
      if (existingUser) {
        return res.status(400).json({ error: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword,
      });
      const sessionId = Math.random().toString(36).substring(7);
      authenticatedSessions.set(sessionId, { id: user.id, role: user.role });
      
      res.json({ 
        user: { id: user.id, username: user.username, email: user.email, fullName: user.fullName, role: user.role },
        sessionId 
      });
    } catch (error) {
      res.status(400).json({ error: "Invalid registration data" });
    }
  });

  app.post("/api/auth/login", async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      const user = await storage.getUserByEmail(email);
      
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const sessionId = Math.random().toString(36).substring(7);
      authenticatedSessions.set(sessionId, { id: user.id, role: user.role });
      
      res.json({ 
        user: { id: user.id, username: user.username, email: user.email, fullName: user.fullName, role: user.role },
        sessionId 
      });
    } catch (error) {
      res.status(400).json({ error: "Login failed" });
    }
  });

  app.post("/api/auth/logout", async (req: AuthRequest, res: Response) => {
    const sessionId = req.headers["x-session-id"] as string;
    if (sessionId) {
      authenticatedSessions.delete(sessionId);
    }
    res.json({ success: true });
  });

  app.get("/api/services", async (req: Request, res: Response) => {
    const services = await storage.getAllServices();
    res.json(services);
  });

  app.post("/api/services/quote", async (req: Request, res: Response) => {
    try {
      const { serviceId, propertySize } = req.body;
      const service = await storage.getService(serviceId);
      
      if (!service) {
        return res.status(404).json({ error: "Service not found" });
      }

      const baseRate = parseFloat(service.baseRate);
      const size = parseInt(propertySize) || 0;
      const quote = Math.max(size * baseRate, 99);
      
      res.json({ amount: quote.toFixed(2) });
    } catch (error) {
      res.status(400).json({ error: "Failed to calculate quote" });
    }
  });

  app.post("/api/bookings", async (req: AuthRequest, res: Response) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const bookingData = insertBookingSchema.parse({
        ...req.body,
        customerId: req.user.id,
      });

      const availableTechs = await storage.getAvailableTechnicians();
      const assignedTech = availableTechs.length > 0 ? availableTechs[0] : null;

      const booking = await storage.createBooking({
        ...bookingData,
        technicianId: assignedTech?.id,
      });

      if (assignedTech) {
        await storage.updateTechnicianAvailability(assignedTech.id, false);
        
        const notification = await storage.createNotification({
          userId: req.user.id,
          type: "success",
          title: "Technician Assigned",
          message: "A technician has been assigned to your booking",
        });

        io.emit("notification", { userId: req.user.id, notification });
      }

      res.json(booking);
    } catch (error) {
      res.status(400).json({ error: "Failed to create booking" });
    }
  });

  app.get("/api/bookings/my", async (req: AuthRequest, res: Response) => {
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const bookings = await storage.getBookingsByCustomer(req.user.id);
    res.json(bookings);
  });

  app.get("/api/bookings/:id", async (req: Request, res: Response) => {
    const booking = await storage.getBooking(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    res.json(booking);
  });

  app.patch("/api/bookings/:id/status", async (req: Request, res: Response) => {
    try {
      const { status } = req.body;
      await storage.updateBookingStatus(req.params.id, status);
      
      const booking = await storage.getBooking(req.params.id);
      if (booking) {
        io.emit("booking-status-update", { bookingId: booking.id, status });
        
        await storage.createNotification({
          userId: booking.customerId,
          type: "info",
          title: "Booking Status Updated",
          message: `Your booking status is now: ${status}`,
        });
      }

      res.json({ success: true });
    } catch (error) {
      res.status(400).json({ error: "Failed to update booking status" });
    }
  });

  app.get("/api/technicians", async (req: Request, res: Response) => {
    const technicians = await storage.getAllTechnicians();
    res.json(technicians);
  });

  app.get("/api/technicians/available", async (req: Request, res: Response) => {
    const technicians = await storage.getAvailableTechnicians();
    res.json(technicians);
  });

  app.post("/api/service-reports", async (req: Request, res: Response) => {
    try {
      const reportData = insertServiceReportSchema.parse(req.body);
      const report = await storage.createServiceReport(reportData);
      
      const booking = await storage.getBooking(reportData.bookingId);
      if (booking) {
        await storage.updateBookingStatus(reportData.bookingId, "completed");
        
        const notification = await storage.createNotification({
          userId: booking.customerId,
          type: "success",
          title: "Service Completed",
          message: "Your service report is ready to view",
        });

        io.emit("notification", { userId: booking.customerId, notification });
        io.emit("service-report", { bookingId: booking.id, report });
      }

      res.json(report);
    } catch (error) {
      res.status(400).json({ error: "Failed to create service report" });
    }
  });

  app.get("/api/service-reports/booking/:bookingId", async (req: Request, res: Response) => {
    const report = await storage.getServiceReportByBooking(req.params.bookingId);
    
    if (!report) {
      return res.status(404).json({ error: "Service report not found" });
    }

    res.json(report);
  });

  app.get("/api/notifications", async (req: AuthRequest, res: Response) => {
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const notifications = await storage.getNotificationsByUser(req.user.id);
    res.json(notifications);
  });

  app.patch("/api/notifications/:id/read", async (req: Request, res: Response) => {
    try {
      await storage.markNotificationAsRead(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(400).json({ error: "Failed to mark notification as read" });
    }
  });

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    socket.on("join-tracking", ({ bookingId }) => {
      socket.join(`booking-${bookingId}`);
    });

    socket.on("update-technician-location", async ({ technicianId, lat, lng, bookingId }) => {
      await storage.updateTechnicianLocation(technicianId, lat, lng);
      io.to(`booking-${bookingId}`).emit("technician-location-update", { lat, lng });
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });

  app.post("/api/seed-data", async (req: Request, res: Response) => {
    try {
      const services = [
        {
          name: "Termite Control",
          description: "Complete termite inspection and treatment to protect your property from structural damage.",
          baseRate: "0.50",
          category: "termite",
        },
        {
          name: "Rodent Control",
          description: "Safe and effective rodent removal with preventive measures for long-term protection.",
          baseRate: "0.30",
          category: "rodent",
        },
        {
          name: "Cockroach Control",
          description: "Comprehensive cockroach elimination and prevention for a cleaner, healthier home.",
          baseRate: "0.20",
          category: "cockroach",
        },
        {
          name: "Bedbug Treatment",
          description: "Thorough bedbug detection and treatment for complete peace of mind.",
          baseRate: "0.40",
          category: "bedbug",
        },
      ];

      for (const service of services) {
        await storage.createService(service);
      }

      const hashedPassword = await bcrypt.hash("demo123", 10);
      const techPassword = await bcrypt.hash("tech123", 10);

      const demoUser = await storage.createUser({
        username: "demo",
        password: hashedPassword,
        email: "demo@pestguard.com",
        fullName: "Demo Customer",
        phone: "555-0100",
        role: "customer",
      });

      const techUser1 = await storage.createUser({
        username: "mike",
        password: techPassword,
        email: "mike@pestguard.com",
        fullName: "Mike Johnson",
        phone: "555-0101",
        role: "technician",
      });

      const techUser2 = await storage.createUser({
        username: "sarah",
        password: techPassword,
        email: "sarah@pestguard.com",
        fullName: "Sarah Williams",
        phone: "555-0102",
        role: "technician",
      });

      await storage.createTechnician({
        userId: techUser1.id,
        specialty: "Termite & General Pest Control",
        isAvailable: true,
      });

      await storage.createTechnician({
        userId: techUser2.id,
        specialty: "Rodent & Bedbug Control",
        isAvailable: true,
      });

      res.json({ message: "Demo data seeded successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to seed data" });
    }
  });

  return httpServer;
}
