import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";

class GenreController {
  getRecords = async (req: Request, res: Response) => {
    try {
      const genres = await prisma.genre.findMany();
      res.json(genres);
    } catch (error) {
      console.error(`Kunne ikke hente genrer: ${error}`);
      res.status(500).json({ error: "Kunne ikke hente genrer" });
    }
  };

  getRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    try {
      const genre = await prisma.genre.findUnique({ where: { id } });

      if (!genre) {
        return res.status(404).json({ error: "Genre findes ikke" });
      }

      res.json(genre);
    } catch (error) {
      console.error(`Kunne ikke hente genre: ${error}`);
      res.status(500).json({ error: "Kunne ikke hente genre" });
    }
  };

  createRecord = async (req: Request, res: Response) => {
    const { title, slug } = req.body;

    try {
      const genre = await prisma.genre.create({ data: { title, slug } });
      res.status(201).json(genre);
    } catch (error) {
      console.error(`Kunne ikke oprette genre: ${error}`);
      res.status(500).json({ error: "Kunne ikke oprette genre" });
    }
  };

  updateRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { title, slug } = req.body;

    try {
      const genre = await prisma.genre.update({
        where: { id },
        data: { title, slug },
      });
      res.json(genre);
    } catch (error) {
      console.error(`Kunne ikke opdatere genre: ${error}`);
      res.status(500).json({ error: "Kunne ikke opdatere genre" });
    }
  };

  deleteRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    try {
      await prisma.genre.delete({ where: { id } });
      res.json({ message: "Genre slettet" });
    } catch (error) {
      console.error(`Kunne ikke slette genre: ${error}`);
      res.status(500).json({ error: "Kunne ikke slette genre" });
    }
  };
}

export const genreController = new GenreController();