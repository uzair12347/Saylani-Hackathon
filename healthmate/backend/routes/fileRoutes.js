// routes/fileRoutes.js
import express from "express";
import cloudinary from "../utils/cloudinaryConfig.js";
import upload from "../utils/fileUpload.js";
import File from "../models/File.js";
import Insight from "../models/Insight.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { analyzeReport } from "../utils/geminiService.js";

const router = express.Router();

// helper: buffer -> data URI
const bufferToDataURI = (file) => {
  const base64 = file.buffer.toString("base64");
  return `data:${file.mimetype};base64,${base64}`;
};

router.post("/upload", authMiddleware, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    // convert buffer to data uri and upload
    const dataUri = bufferToDataURI(req.file);
    const uploadResult = await cloudinary.uploader.upload(dataUri, {
      resource_type: "auto",
      folder: "healthmate_reports",
    });

    // save file record
    const fileDoc = await File.create({
      fileName: req.file.originalname,
      fileUrl: uploadResult.secure_url,
      fileType: req.file.mimetype,
      public_id: uploadResult.public_id,
      user: req.user.id,
    });

    // For AI: ideally extract text from PDF/image using OCR or PDF parser.
    // For now we'll send a placeholder or file name to AI.
    const textForAI = `Please summarize this medical report filename: ${req.file.originalname}.`; 
    // If you implement OCR, set textForAI = extractedText;

    const summary = await analyzeReport(textForAI);

    const insightDoc = await Insight.create({
      reportId: uploadResult.public_id,
      file: fileDoc._id,
      user: req.user.id,
      text: summary,
    });

    res.json({
      message: "File uploaded and AI insight saved",
      file: fileDoc,
      insight: insightDoc,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Upload error", error: err.message });
  }
});

export default router;
