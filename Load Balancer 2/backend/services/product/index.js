import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const port = process.env.PORT || 8003;
const serverName = process.env.SERVER_NAME || `port ${port}`;

app.use(express.json());
app.get("/", (req, res) => {
  return res
    .set("Cache-Control", "no-store")
    .status(200)
    .json({ message: `Hello from product services` });
});

app.listen(port, () => {
  console.log(`Server started ${port}`);
});
