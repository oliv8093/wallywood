import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";

class CartlineController {
  getRecords = async (req: Request, res: Response) => {
    try {
      const cartlines = await prisma.cartline.findMany();
      res.json(cartlines);
    } catch (error) {
      console.error(`Kunne ikke hente cartlines: ${error}`);
      res.status(500).json({ error: "Kunne ikke hente cartlines" });
    }
  };

  getRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    try {
      const cartline = await prisma.cartline.findUnique({ where: { id } });

      if (!cartline) {
        return res.status(404).json({ error: "Cartline findes ikke" });
      }

      res.json(cartline);
    } catch (error) {
      console.error(`Kunne ikke hente cartline: ${error}`);
      res.status(500).json({ error: "Kunne ikke hente cartline" });
    }
  };

  createRecord = async (req: Request, res: Response) => {
    const { userId, posterId, quantity } = req.body;

    try {
      const cartline = await prisma.cartline.create({
        data: { userId, posterId, quantity },
      });
      res.status(201).json(cartline);
    } catch (error) {
      console.error(`Kunne ikke oprette cartline: ${error}`);
      res.status(500).json({ error: "Kunne ikke oprette cartline" });
    }
  };

  updateRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { userId, posterId, quantity } = req.body;

    try {
      const cartline = await prisma.cartline.update({
        where: { id },
        data: { userId, posterId, quantity },
      });
      res.json(cartline);
    } catch (error) {
      console.error(`Kunne ikke opdatere cartline: ${error}`);
      res.status(500).json({ error: "Kunne ikke opdatere cartline" });
    }
  };

  deleteRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    try {
      await prisma.cartline.delete({ where: { id } });
      res.json({ message: "Cartline slettet" });
    } catch (error) {
      console.error(`Kunne ikke slette cartline: ${error}`);
      res.status(500).json({ error: "Kunne ikke slette cartline" });
    }
  };
}

export const cartlineController = new CartlineController();