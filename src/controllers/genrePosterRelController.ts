import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";

class GenrePosterRelController {
  getRecords = async (req: Request, res: Response) => {
    try {
      const rels = await prisma.genrePosterRel.findMany();
      res.json(rels);
    } catch (error) {
      console.error(`Kunne ikke hente koblinger: ${error}`);
      res.status(500).json({ error: "Kunne ikke hente koblinger" });
    }
  };

  getRecord = async (req: Request, res: Response) => {
    const genreId = Number(req.params.genreId);
    const posterId = Number(req.params.posterId);

    try {
      const rel = await prisma.genrePosterRel.findUnique({
        where: { genreId_posterId: { genreId, posterId } },
      });

      if (!rel) {
        return res.status(404).json({ error: "Kobling findes ikke" });
      }

      res.json(rel);
    } catch (error) {
      console.error(`Kunne ikke hente kobling: ${error}`);
      res.status(500).json({ error: "Kunne ikke hente kobling" });
    }
  };

  createRecord = async (req: Request, res: Response) => {
    const { genreId, posterId } = req.body;

    try {
      const rel = await prisma.genrePosterRel.create({
        data: { genreId, posterId },
      });
      res.status(201).json(rel);
    } catch (error) {
      console.error(`Kunne ikke oprette kobling: ${error}`);
      res.status(500).json({ error: "Kunne ikke oprette kobling" });
    }
  };

  updateRecord = async (req: Request, res: Response) => {
    const genreId = Number(req.params.genreId);
    const posterId = Number(req.params.posterId);

    try {
      const rel = await prisma.genrePosterRel.update({
        where: { genreId_posterId: { genreId, posterId } },
        data: { genreId: req.body.genreId, posterId: req.body.posterId },
      });
      res.json(rel);
    } catch (error) {
      console.error(`Kunne ikke opdatere kobling: ${error}`);
      res.status(500).json({ error: "Kunne ikke opdatere kobling" });
    }
  };

  deleteRecord = async (req: Request, res: Response) => {
    const genreId = Number(req.params.genreId);
    const posterId = Number(req.params.posterId);

    try {
      await prisma.genrePosterRel.delete({
        where: { genreId_posterId: { genreId, posterId } },
      });
      res.json({ message: "Kobling slettet" });
    } catch (error) {
      console.error(`Kunne ikke slette kobling: ${error}`);
      res.status(500).json({ error: "Kunne ikke slette kobling" });
    }
  };
}

export const genrePosterRelController = new GenrePosterRelController();