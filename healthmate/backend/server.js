import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js"; // ✅ check this
import fileRoutes from "./routes/fileRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";


dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/files", fileRoutes);


// ✅ MOUNT AUTH ROUTE
app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);

// ✅ ROOT TEST ROUTE
app.get("/", (req, res) => {
  res.send("✅ HealthMate backend running successfully...");
});

// ✅ SERVER START
app.listen(5000, () => console.log("🚀 Server started on port 5000"));
