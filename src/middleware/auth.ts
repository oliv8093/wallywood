import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Du skal være logget ind" });
  }

  try {
    res.locals.user = jwt.verify(token, process.env.JWT_SECRET as string);
    next();
  } catch (error) {
    res.status(401).json({ error: "Ugyldigt eller udløbet token" });
  }
};

export const requireAdmin = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (res.locals.user?.role !== "ADMIN") {
    return res.status(403).json({ error: "Kun ADMIN har adgang" });
  }

  next();
};