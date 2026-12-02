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

    if (!firstname || !lastname || !email || !password) {
      return res
        .status(400)
        .json({ error: "firstname, lastname, email og password er påkrævet" });
    }

    try {
      const user = await prisma.user.create({
        data: {
          firstname,
          lastname,
          email,
          password: await bcrypt.hash(password, 10),
          ...(role && { role }),
          ...(isActive !== undefined && { isActive: Boolean(isActive) }),
        },
        omit: { password: true },
      });
      res.status(201).json(user);
    } catch (error) {
      if ((error as { code?: string }).code === "P2002") {
        return res.status(409).json({ error: "Email er allerede i brug" });
      }
      console.error(`Kunne ikke oprette bruger: ${error}`);
      res.status(500).json({ error: "Kunne ikke oprette bruger" });
    }
  };

  updateRecord = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { password, isActive, ...userData } = req.body;

    if (typeof password === "string" && password.length > 0) {
      userData.password = await bcrypt.hash(password, 10);
    }

    if (isActive !== undefined) {
      userData.isActive = Boolean(isActive);
    }

    try {
      const user = await prisma.user.update({
        where: { id },
        data: userData,
        omit: { password: true },
      });
      res.json(user);
    } catch (error) {
      const code = (error as { code?: string }).code;
      if (code === "P2025") {
        return res.status(404).json({ error: "Bruger findes ikke" });
      }
      if (code === "P2002") {
        return res.status(409).json({ error: "Email er allerede i brug" });
      }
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
      const code = (error as { code?: string }).code;
      if (code === "P2025") {
        return res.status(404).json({ error: "Bruger findes ikke" });
      }
      if (code === "P2003") {
        return res.status(409).json({
          error: "Brugeren har cartlines eller bedømmelser og kan ikke slettes",
        });
      }
      console.error(`Kunne ikke slette bruger: ${error}`);
      res.status(500).json({ error: "Kunne ikke slette bruger" });
    }
  };
}

export const userController = new UserController();