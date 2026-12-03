import { Router } from "express";
import { userController } from "../controllers/userController.js";

export const userRoutes = Router();

userRoutes.get("/", userController.getRecords);
userRoutes.get("/:id", userController.getRecord);
userRoutes.post("/", userController.createRecord);
userRoutes.put("/:id", userController.updateRecord);
userRoutes.delete("/:id", userController.deleteRecord);
