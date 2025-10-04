import { 
  type User, type InsertUser,
  type Technician, type InsertTechnician,
  type Service, type InsertService,
  type Booking, type InsertBooking,
  type ServiceReport, type InsertServiceReport,
  type Notification, type InsertNotification
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getTechnician(id: string): Promise<Technician | undefined>;
  getTechnicianByUserId(userId: string): Promise<Technician | undefined>;
  getAllTechnicians(): Promise<Technician[]>;
  getAvailableTechnicians(): Promise<Technician[]>;
  createTechnician(technician: InsertTechnician): Promise<Technician>;
  updateTechnicianLocation(id: string, lat: string, lng: string): Promise<void>;
  updateTechnicianAvailability(id: string, isAvailable: boolean): Promise<void>;
  
  getService(id: string): Promise<Service | undefined>;
  getAllServices(): Promise<Service[]>;
  createService(service: InsertService): Promise<Service>;
  
  getBooking(id: string): Promise<Booking | undefined>;
  getBookingsByCustomer(customerId: string): Promise<Booking[]>;
  getBookingsByTechnician(technicianId: string): Promise<Booking[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBookingStatus(id: string, status: string): Promise<void>;
  updateBookingTechnician(id: string, technicianId: string): Promise<void>;
  updateBookingPaymentStatus(id: string, paymentStatus: string): Promise<void>;
  
  getServiceReport(id: string): Promise<ServiceReport | undefined>;
  getServiceReportByBooking(bookingId: string): Promise<ServiceReport | undefined>;
  createServiceReport(report: InsertServiceReport): Promise<ServiceReport>;
  
  getNotificationsByUser(userId: string): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  markNotificationAsRead(id: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private technicians: Map<string, Technician>;
  private services: Map<string, Service>;
  private bookings: Map<string, Booking>;
  private serviceReports: Map<string, ServiceReport>;
  private notifications: Map<string, Notification>;

  constructor() {
    this.users = new Map();
    this.technicians = new Map();
    this.services = new Map();
    this.bookings = new Map();
    this.serviceReports = new Map();
    this.notifications = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser,
      phone: insertUser.phone ?? null,
      role: insertUser.role ?? "customer",
      id,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async getTechnician(id: string): Promise<Technician | undefined> {
    return this.technicians.get(id);
  }

  async getTechnicianByUserId(userId: string): Promise<Technician | undefined> {
    return Array.from(this.technicians.values()).find(
      (tech) => tech.userId === userId,
    );
  }

  async getAllTechnicians(): Promise<Technician[]> {
    return Array.from(this.technicians.values());
  }

  async getAvailableTechnicians(): Promise<Technician[]> {
    return Array.from(this.technicians.values()).filter(
      (tech) => tech.isAvailable,
    );
  }

  async createTechnician(insertTechnician: InsertTechnician): Promise<Technician> {
    const id = randomUUID();
    const technician: Technician = { 
      ...insertTechnician,
      avatar: insertTechnician.avatar ?? null,
      specialty: insertTechnician.specialty ?? null,
      isAvailable: insertTechnician.isAvailable ?? true,
      currentLat: insertTechnician.currentLat ?? null,
      currentLng: insertTechnician.currentLng ?? null,
      id 
    };
    this.technicians.set(id, technician);
    return technician;
  }

  async updateTechnicianLocation(id: string, lat: string, lng: string): Promise<void> {
    const technician = this.technicians.get(id);
    if (technician) {
      technician.currentLat = lat;
      technician.currentLng = lng;
      this.technicians.set(id, technician);
    }
  }

  async updateTechnicianAvailability(id: string, isAvailable: boolean): Promise<void> {
    const technician = this.technicians.get(id);
    if (technician) {
      technician.isAvailable = isAvailable;
      this.technicians.set(id, technician);
    }
  }

  async getService(id: string): Promise<Service | undefined> {
    return this.services.get(id);
  }

  async getAllServices(): Promise<Service[]> {
    return Array.from(this.services.values());
  }

  async createService(insertService: InsertService): Promise<Service> {
    const id = randomUUID();
    const service: Service = { ...insertService, id };
    this.services.set(id, service);
    return service;
  }

  async getBooking(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async getBookingsByCustomer(customerId: string): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(
      (booking) => booking.customerId === customerId,
    );
  }

  async getBookingsByTechnician(technicianId: string): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(
      (booking) => booking.technicianId === technicianId,
    );
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const booking: Booking = { 
      ...insertBooking,
      status: insertBooking.status ?? "scheduled",
      technicianId: insertBooking.technicianId ?? null,
      propertySize: insertBooking.propertySize ?? null,
      totalAmount: insertBooking.totalAmount ?? null,
      paymentStatus: insertBooking.paymentStatus ?? "pending",
      id,
      createdAt: new Date()
    };
    this.bookings.set(id, booking);
    return booking;
  }

  async updateBookingStatus(id: string, status: string): Promise<void> {
    const booking = this.bookings.get(id);
    if (booking) {
      booking.status = status;
      this.bookings.set(id, booking);
    }
  }

  async updateBookingTechnician(id: string, technicianId: string): Promise<void> {
    const booking = this.bookings.get(id);
    if (booking) {
      booking.technicianId = technicianId;
      this.bookings.set(id, booking);
    }
  }

  async updateBookingPaymentStatus(id: string, paymentStatus: string): Promise<void> {
    const booking = this.bookings.get(id);
    if (booking) {
      booking.paymentStatus = paymentStatus;
      this.bookings.set(id, booking);
    }
  }

  async getServiceReport(id: string): Promise<ServiceReport | undefined> {
    return this.serviceReports.get(id);
  }

  async getServiceReportByBooking(bookingId: string): Promise<ServiceReport | undefined> {
    return Array.from(this.serviceReports.values()).find(
      (report) => report.bookingId === bookingId,
    );
  }

  async createServiceReport(insertReport: InsertServiceReport): Promise<ServiceReport> {
    const id = randomUUID();
    const report: ServiceReport = { 
      ...insertReport,
      chemicalsUsed: insertReport.chemicalsUsed ?? null,
      photos: insertReport.photos ?? null,
      id,
      completedAt: new Date()
    };
    this.serviceReports.set(id, report);
    return report;
  }

  async getNotificationsByUser(userId: string): Promise<Notification[]> {
    return Array.from(this.notifications.values())
      .filter((notif) => notif.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createNotification(insertNotification: InsertNotification): Promise<Notification> {
    const id = randomUUID();
    const notification: Notification = { 
      ...insertNotification,
      read: insertNotification.read ?? false,
      id,
      createdAt: new Date()
    };
    this.notifications.set(id, notification);
    return notification;
  }

  async markNotificationAsRead(id: string): Promise<void> {
    const notification = this.notifications.get(id);
    if (notification) {
      notification.read = true;
      this.notifications.set(id, notification);
    }
  }
}

export const storage = new MemStorage();
