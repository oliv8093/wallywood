import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma.js";

class AuthController {
  login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "email og password er påkrævet" });
    }

    try {
      const user = await prisma.user.findUnique({ where: { email } });

      if (!user || !user.isActive) {
        return res.status(401).json({ error: "Forkert email eller password" });
      }

      const passwordIsValid = await bcrypt.compare(password, user.password);

      if (!passwordIsValid) {
        return res.status(401).json({ error: "Forkert email eller password" });
      }

      const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET as string,
        { expiresIn: "1h" },
      );

      res.json({ token });
    } catch (error) {
      console.error(`Kunne ikke logge ind: ${error}`);
      res.status(500).json({ error: "Kunne ikke logge ind" });
    }
  };
}

export const authController = new AuthController();