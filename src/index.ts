import "dotenv/config";
import express from "express";
import cors from "cors";
import { userRoutes } from "./routes/userRoutes.js";
import { genreRoutes } from "./routes/genreRoutes.js";
import { posterRoutes } from "./routes/posterRoutes.js";
import { authRoutes } from "./routes/authRoutes.js";
import { cartlineRoutes } from "./routes/cartlineRoutes.js";
import { userRatingRoutes } from "./routes/userRatingRoutes.js";
import { genrePosterRelRoutes } from "./routes/genrePosterRelRoutes.js";

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Wallywood API kører" });
});

app.use("/api/users", userRoutes);
app.use("/api/genres", genreRoutes);
app.use("/api/posters", posterRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/cartlines", cartlineRoutes);
app.use("/api/user-ratings", userRatingRoutes);
app.use("/api/genre-poster-rels", genrePosterRelRoutes);

app.listen(port, () => {
  console.log(`Server kører på http://localhost:${port}`);
});