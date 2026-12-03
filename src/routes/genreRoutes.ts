import { Router } from "express";
import { genreController } from "../controllers/genreController.js";

export const genreRoutes = Router();


genreRoutes.get("/", genreController.getRecords);
genreRoutes.get("/:id", genreController.getRecord);
genreRoutes.post("/", genreController.createRecord);
genreRoutes.put("/:id", genreController.updateRecord);
genreRoutes.delete("/:id", genreController.deleteRecord);