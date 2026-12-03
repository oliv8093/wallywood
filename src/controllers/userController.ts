import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma.js";

class UserController {
  getRecords = async (req: Request, res: Response) => {
    try {
      const users = await prisma.user.findMany({
        omit: { password: true },
      });
      res.json(users);
    } catch (error) {
      console.error(`Kunne ikke hente brugere: ${error}`);
      res.status(500).json({ error: "Kunne ikke hente brugere" });
    }
  };

  getRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    try {
      const user = await prisma.user.findUnique({
        where: { id },
        omit: { password: true },
      });

      if (!user) {
        return res.status(404).json({ error: "Bruger findes ikke" });
      }

      res.json(user);
    } catch (error) {
      console.error(`Kunne ikke hente bruger: ${error}`);
      res.status(500).json({ error: "Kunne ikke hente bruger" });
    }
  };

  createRecord = async (req: Request, res: Response) => {
    const { firstname, lastname, email, password, role, isActive } = req.body;

    try {
      const user = await prisma.user.create({
        data: {
          firstname,
          lastname,
          email,
          password: await bcrypt.hash(password, 10),
          role,
          isActive,
        },
        omit: { password: true },
      });
      res.status(201).json(user);
    } catch (error) {
      console.error(`Kunne ikke oprette bruger: ${error}`);
      res.status(500).json({ error: "Kunne ikke oprette bruger" });
    }
  };

  updateRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { password, ...userData } = req.body;

    try {
      const user = await prisma.user.update({
        where: { id },
        data: {
          ...userData,
          ...(password && { password: await bcrypt.hash(password, 10) }),
        },
        omit: { password: true },
      });
      res.json(user);
    } catch (error) {
      console.error(`Kunne ikke opdatere bruger: ${error}`);
      res.status(500).json({ error: "Kunne ikke opdatere bruger" });
    }
  };

  deleteRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    try {
      await prisma.user.delete({ where: { id } });
      res.json({ message: "Bruger slettet" });
    } catch (error) {
      console.error(`Kunne ikke slette bruger: ${error}`);
      res.status(500).json({ error: "Kunne ikke slette bruger" });
    }
  };
}

export const userController = new UserController();