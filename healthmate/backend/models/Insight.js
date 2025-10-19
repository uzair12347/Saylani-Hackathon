// models/Insight.js
import mongoose from "mongoose";

const insightSchema = new mongoose.Schema({
  reportId: String,  // Cloudinary public_id or File._id
  file: { type: mongoose.Schema.Types.ObjectId, ref: "File" },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  text: String,      // AI summary
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Insight", insightSchema);
