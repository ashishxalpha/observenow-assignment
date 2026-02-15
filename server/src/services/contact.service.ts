import { db } from "../db";
import { savedContacts } from "../db/schema";
import { eq, ilike, or, desc, count } from "drizzle-orm";
import { PaginatedContacts, Contact, ContactQueryParams } from "../types/contact.types";
import { CreateContactInput } from "../validators/contact.validator";

class ContactService {
  async getAll({ search = "", page = 1, limit = 10 }: ContactQueryParams): Promise<PaginatedContacts> {
    const offset = (page - 1) * limit;

    // build where clause if search text was provided
    const where = search
      ? or(
          ilike(savedContacts.name, `%${search}%`),
          ilike(savedContacts.company, `%${search}%`)
        )
      : undefined;

    const [contacts, totalResult] = await Promise.all([
      db
        .select()
        .from(savedContacts)
        .where(where)
        .orderBy(desc(savedContacts.createdAt))
        .limit(limit)
        .offset(offset),
      db
        .select({ count: count() })
        .from(savedContacts)
        .where(where),
    ]);

    const total = totalResult[0].count;

    return {
      contacts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async create(data: CreateContactInput): Promise<Contact> {
    // convert empty strings to null before storing
    const rows = await db
      .insert(savedContacts)
      .values({
        name: data.name,
        email: data.email || null,
        phone: data.phone || null,
        company: data.company || null,
      })
      .returning();

    return rows[0];
  }

  async deleteById(id: number): Promise<Contact | null> {
    const deleted = await db
      .delete(savedContacts)
      .where(eq(savedContacts.id, id))
      .returning();

    return deleted[0] ?? null;
  }
}

export const contactService = new ContactService();
