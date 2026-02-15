import { Router } from "express";
import { getContacts, addContact, removeContact } from "../controllers/contact.controller";
import { asyncHandler } from "../middleware/asyncHandler";

const router = Router();

router.get("/", asyncHandler(getContacts));
router.post("/", asyncHandler(addContact));
router.delete("/:id", asyncHandler(removeContact));

export default router;
