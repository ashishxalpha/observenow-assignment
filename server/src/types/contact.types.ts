import { savedContacts } from "../db/schema";
import { InferSelectModel, InferInsertModel } from "drizzle-orm";

// infer row types directly from the drizzle schema
export type Contact = InferSelectModel<typeof savedContacts>;
export type NewContact = InferInsertModel<typeof savedContacts>;

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedContacts {
  contacts: Contact[];
  pagination: PaginationMeta;
}

export interface ContactQueryParams {
  search?: string;
  page?: number;
  limit?: number;
}
