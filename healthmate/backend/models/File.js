// models/File.js
import mongoose from "mongoose";

const fileSchema = new mongoose.Schema({
  fileName: String,
  fileUrl: String,
  fileType: String,
  public_id: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  uploadDate: { type: Date, default: Date.now },
});

export default mongoose.model("File", fileSchema);
