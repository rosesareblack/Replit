import { eq } from "drizzle-orm";
import { db } from "./db";
import { 
  type User, 
  type InsertUser,
  type Document,
  type InsertDocument,
  type LinguisticMetrics,
  type InsertMetrics,
  users,
  documents,
  linguisticMetrics
} from "@shared/schema";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Document methods
  getDocument(id: string): Promise<Document | undefined>;
  getDocumentsByUserId(userId: string): Promise<Document[]>;
  createDocument(doc: InsertDocument): Promise<Document>;
  updateDocument(id: string, doc: Partial<InsertDocument>): Promise<Document>;
  deleteDocument(id: string): Promise<void>;
  
  // Metrics methods
  getMetricsByDocumentId(documentId: string): Promise<LinguisticMetrics | undefined>;
  createOrUpdateMetrics(metrics: InsertMetrics): Promise<LinguisticMetrics>;
}

export class DbStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  // Document methods
  async getDocument(id: string): Promise<Document | undefined> {
    const result = await db.select().from(documents).where(eq(documents.id, id));
    return result[0];
  }

  async getDocumentsByUserId(userId: string): Promise<Document[]> {
    return db.select().from(documents).where(eq(documents.userId, userId));
  }

  async createDocument(doc: InsertDocument): Promise<Document> {
    const result = await db.insert(documents).values(doc).returning();
    return result[0];
  }

  async updateDocument(id: string, doc: Partial<InsertDocument>): Promise<Document> {
    const result = await db
      .update(documents)
      .set({ ...doc, updatedAt: new Date() })
      .where(eq(documents.id, id))
      .returning();
    return result[0];
  }

  async deleteDocument(id: string): Promise<void> {
    await db.delete(documents).where(eq(documents.id, id));
  }

  // Metrics methods
  async getMetricsByDocumentId(documentId: string): Promise<LinguisticMetrics | undefined> {
    const result = await db
      .select()
      .from(linguisticMetrics)
      .where(eq(linguisticMetrics.documentId, documentId));
    return result[0];
  }

  async createOrUpdateMetrics(metrics: InsertMetrics): Promise<LinguisticMetrics> {
    const existing = await this.getMetricsByDocumentId(metrics.documentId);
    
    if (existing) {
      const result = await db
        .update(linguisticMetrics)
        .set({ ...metrics, updatedAt: new Date() })
        .where(eq(linguisticMetrics.documentId, metrics.documentId))
        .returning();
      return result[0];
    } else {
      const result = await db.insert(linguisticMetrics).values(metrics).returning();
      return result[0];
    }
  }
}

export const storage = new DbStorage();
