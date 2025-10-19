// routes/aiRoutes.js
import express from "express";
import multer from "multer";

const router = express.Router();

// File upload setup
const storage = multer.memoryStorage(); // memory me file store hogi
const upload = multer({ storage });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    const { text } = req.body;
    const file = req.file;

    // Yahan AI processing logic
    // For demo, hum dummy response bhejenge
    let responseText = `You said: "${text}"`;

    if (file) {
      responseText += ` | File received: ${file.originalname}`;
    }

    res.json({ response: responseText });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "AI processing failed" });
  }
});

export default router;
