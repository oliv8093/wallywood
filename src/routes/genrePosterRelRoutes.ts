import { Router } from "express";
import { genrePosterRelController } from "../controllers/genrePosterRelController.js";
import { authenticate, requireAdmin } from "../middleware/auth.js";

export const genrePosterRelRoutes = Router();

genrePosterRelRoutes.get("/", genrePosterRelController.getRecords);
genrePosterRelRoutes.get("/:genreId/:posterId", genrePosterRelController.getRecord);
genrePosterRelRoutes.post("/", authenticate, requireAdmin, genrePosterRelController.createRecord);
genrePosterRelRoutes.put("/:genreId/:posterId", authenticate, requireAdmin, genrePosterRelController.updateRecord);
genrePosterRelRoutes.delete("/:genreId/:posterId", authenticate, requireAdmin, genrePosterRelController.deleteRecord);