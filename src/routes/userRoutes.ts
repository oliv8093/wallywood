import { Router } from "express";
import { userController } from "../controllers/userController.js";
import { authenticate, requireAdmin } from "../middleware/auth.js";

export const userRoutes = Router();

userRoutes.get("/", userController.getRecords);
userRoutes.get("/:id", userController.getRecord);
userRoutes.post("/", authenticate, requireAdmin, userController.createRecord);
userRoutes.put("/:id", authenticate, requireAdmin, userController.updateRecord);
userRoutes.delete("/:id", authenticate, requireAdmin, userController.deleteRecord);