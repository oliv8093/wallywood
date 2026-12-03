import { Router } from "express";
import { genreController } from "../controllers/genreController.js";
import { authenticate, requireAdmin } from "../middleware/auth.js";

export const genreRoutes = Router();

genreRoutes.get("/", genreController.getRecords);
genreRoutes.get("/:id", genreController.getRecord);
genreRoutes.post("/", authenticate, requireAdmin, genreController.createRecord);
genreRoutes.put("/:id", authenticate, requireAdmin, genreController.updateRecord);
genreRoutes.delete("/:id", authenticate, requireAdmin, genreController.deleteRecord);