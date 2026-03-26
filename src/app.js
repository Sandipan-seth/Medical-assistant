import express from "express";
import dotenv from "dotenv";
import ragRoutes from "./routes/ragRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use("/api", ragRoutes);

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});