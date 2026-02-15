import { Request, Response } from "express";
import { contactService } from "../services/contact.service";
import { createContactSchema } from "../validators/contact.validator";

export async function getContacts(req: Request, res: Response) {
  const search = (req.query.search as string) || "";
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;

  const result = await contactService.getAll({ search, page, limit });
  res.json(result);
}

export async function addContact(req: Request, res: Response) {
  const parsed = createContactSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const contact = await contactService.create(parsed.data);
  res.status(201).json(contact);
}

export async function removeContact(req: Request, res: Response) {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid contact ID" });
    return;
  }

  const deleted = await contactService.deleteById(id);

  if (!deleted) {
    res.status(404).json({ error: "Contact not found" });
    return;
  }

  res.json({ message: "Contact deleted", contact: deleted });
}
