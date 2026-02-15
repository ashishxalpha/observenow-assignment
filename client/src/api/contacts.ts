import { ContactsResponse, CreateContactPayload, Contact } from "../types/contact";

const BASE_URL = "/api/contacts";

export async function fetchContacts(
  search: string,
  page: number,
  limit: number
): Promise<ContactsResponse> {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  params.set("page", String(page));
  params.set("limit", String(limit));

  const res = await fetch(`${BASE_URL}?${params.toString()}`);
  if (!res.ok) {
    throw new Error("Failed to fetch contacts");
  }
  return res.json();
}

export async function createContact(
  data: CreateContactPayload
): Promise<Contact> {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to create contact");
  }
  return res.json();
}

export async function deleteContact(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete contact");
  }
}
