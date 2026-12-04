import { Router } from "express";
import { cartlineController } from "../controllers/cartlineController.js";
import { authenticate, requireAdmin } from "../middleware/auth.js";

export const cartlineRoutes = Router();

cartlineRoutes.get("/", authenticate, cartlineController.getRecords);
cartlineRoutes.get("/:id", authenticate, cartlineController.getRecord);
cartlineRoutes.post("/", authenticate, requireAdmin, cartlineController.createRecord);
cartlineRoutes.put("/:id", authenticate, requireAdmin, cartlineController.updateRecord);
cartlineRoutes.delete("/:id", authenticate, requireAdmin, cartlineController.deleteRecord);