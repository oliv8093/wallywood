import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";

class PosterController {
  getRecords = async (req: Request, res: Response) => {
    try {
      const posters = await prisma.poster.findMany();
      res.json(posters);
    } catch (error) {
      console.error(`Kunne ikke hente plakater: ${error}`);
      res.status(500).json({ error: "Kunne ikke hente plakater" });
    }
  };

  getRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    try {
      const poster = await prisma.poster.findUnique({
        where: { id },
        include: { genres: { include: { genre: true } } },
      });

      if (!poster) {
        return res.status(404).json({ error: "Plakat findes ikke" });
      }

      res.json(poster);
    } catch (error) {
      console.error(`Kunne ikke hente plakat: ${error}`);
      res.status(500).json({ error: "Kunne ikke hente plakat" });
    }
  };

  createRecord = async (req: Request, res: Response) => {
    const { name, slug, description, image, width, height, price, stock, genreIds } =
      req.body;

    try {
      const poster = await prisma.poster.create({
        data: {
          name,
          slug,
          description,
          image,
          width,
          height,
          price,
          stock,
          genres: {
            create: (genreIds ?? []).map((genreId: number) => ({ genreId })),
          },
        },
        include: { genres: true },
      });
      res.status(201).json(poster);
    } catch (error) {
      console.error(`Kunne ikke oprette plakat: ${error}`);
      res.status(500).json({ error: "Kunne ikke oprette plakat" });
    }
  };

  updateRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { genreIds, ...posterData } = req.body;

    try {
      const poster = await prisma.poster.update({
        where: { id },
        data: {
          ...posterData,
          ...(genreIds && {
            genres: {
              deleteMany: {},
              create: genreIds.map((genreId: number) => ({ genreId })),
            },
          }),
        },
        include: { genres: true },
      });
      res.json(poster);
    } catch (error) {
      console.error(`Kunne ikke opdatere plakat: ${error}`);
      res.status(500).json({ error: "Kunne ikke opdatere plakat" });
    }
  };

  deleteRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    try {
      await prisma.genrePosterRel.deleteMany({ where: { posterId: id } });
      await prisma.poster.delete({ where: { id } });
      res.json({ message: "Plakat slettet" });
    } catch (error) {
      console.error(`Kunne ikke slette plakat: ${error}`);
      res.status(500).json({ error: "Kunne ikke slette plakat" });
    }
  };
}

export const posterController = new PosterController();