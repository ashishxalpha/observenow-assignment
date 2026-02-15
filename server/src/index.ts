import "dotenv/config";
import express from "express";
import cors from "cors";
import contactRoutes from "./routes/contact.routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
const PORT = process.env.PORT || 3001;

// middleware
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// routes
app.use("/api/contacts", contactRoutes);

// health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

// global error handler (must be registered after routes)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
