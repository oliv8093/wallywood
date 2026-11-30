import "dotenv/config";
import express from "express"; 
import cors from "cors";

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "wally virker api'en virker" });
});



app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});