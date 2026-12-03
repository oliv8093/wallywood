import "dotenv/config";
import express from "express";
import cors from "cors";
import { userRoutes } from "./routes/userRoutes.js";
import { genreRoutes } from "./routes/genreRoutes.js";

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Wallywood API kører" });
});

app.use("/api/users", userRoutes);
app.use("/api/genres", genreRoutes);

app.listen(port, () => {
  console.log(`Server kører på http://localhost:${port}`);
});