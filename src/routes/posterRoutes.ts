import { Router } from "express";
import { posterController } from "../controllers/posterController.js";
import { authenticate, requireAdmin } from "../middleware/auth.js";

export const posterRoutes = Router();

posterRoutes.get("/", posterController.getRecords);
posterRoutes.get("/:id", posterController.getRecord);
posterRoutes.post("/", authenticate, requireAdmin, posterController.createRecord);
posterRoutes.put("/:id", authenticate, requireAdmin, posterController.updateRecord);
posterRoutes.delete("/:id", authenticate, requireAdmin, posterController.deleteRecord);