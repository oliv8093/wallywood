import { Router } from "express";
import { userRatingController } from "../controllers/userRatingController.js";
import { authenticate, requireAdmin } from "../middleware/auth.js";

export const userRatingRoutes = Router();

userRatingRoutes.get("/", userRatingController.getRecords);
userRatingRoutes.get("/:id", userRatingController.getRecord);
userRatingRoutes.post("/", authenticate, requireAdmin, userRatingController.createRecord);
userRatingRoutes.put("/:id", authenticate, requireAdmin, userRatingController.updateRecord);
userRatingRoutes.delete("/:id", authenticate, requireAdmin, userRatingController.deleteRecord);