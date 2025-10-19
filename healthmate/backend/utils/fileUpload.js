// utils/fileUpload.js
import multer from "multer";

// Memory storage: file server me store nahi hogi, Cloudinary ko upload karenge
const storage = multer.memoryStorage();

// Multer instance
const upload = multer({ storage });

// Default export
export default upload;
