import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";

class UserRatingController {
  getRecords = async (req: Request, res: Response) => {
    try {
      const userRatings = await prisma.userRating.findMany();
      res.json(userRatings);
    } catch (error) {
      console.error(`Kunne ikke hente bedømmelser: ${error}`);
      res.status(500).json({ error: "Kunne ikke hente bedømmelser" });
    }
  };

  getRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    try {
      const userRating = await prisma.userRating.findUnique({ where: { id } });

      if (!userRating) {
        return res.status(404).json({ error: "Bedømmelse findes ikke" });
      }

      res.json(userRating);
    } catch (error) {
      console.error(`Kunne ikke hente bedømmelse: ${error}`);
      res.status(500).json({ error: "Kunne ikke hente bedømmelse" });
    }
  };

  createRecord = async (req: Request, res: Response) => {
    const { userId, posterId, numStars } = req.body;

    try {
      const userRating = await prisma.userRating.create({
        data: { userId, posterId, numStars },
      });
      res.status(201).json(userRating);
    } catch (error) {
      console.error(`Kunne ikke oprette bedømmelse: ${error}`);
      res.status(500).json({ error: "Kunne ikke oprette bedømmelse" });
    }
  };

  updateRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { userId, posterId, numStars } = req.body;

    try {
      const userRating = await prisma.userRating.update({
        where: { id },
        data: { userId, posterId, numStars },
      });
      res.json(userRating);
    } catch (error) {
      console.error(`Kunne ikke opdatere bedømmelse: ${error}`);
      res.status(500).json({ error: "Kunne ikke opdatere bedømmelse" });
    }
  };

  deleteRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    try {
      await prisma.userRating.delete({ where: { id } });
      res.json({ message: "Bedømmelse slettet" });
    } catch (error) {
      console.error(`Kunne ikke slette bedømmelse: ${error}`);
      res.status(500).json({ error: "Kunne ikke slette bedømmelse" });
    }
  };
}

export const userRatingController = new UserRatingController();