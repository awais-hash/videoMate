import multer from "multer";
import path from "path";
import os from "os";
import fs from 'fs'

// 1. Storage Configuration
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "./public/temp");
//   },
import multer from "multer";
import path from "path";
import os from "os";
import fs from "fs";

// 1. Storage: Vercel par sirf /tmp writable hai (os.tmpdir() wahi deta hai)
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, os.tmpdir());
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
  },
});

// 2. File Filter (sirf images aur videos)
const fileFilter = (req, file, cb) => {
  const allowedImageTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
  const allowedVideoTypes = ["video/mp4", "video/mkv", "video/quicktime"];

  if (
    allowedImageTypes.includes(file.mimetype) ||
    allowedVideoTypes.includes(file.mimetype)
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only Image or Video files are allowed!"), false);
  }
};

// 3. Upload middleware
export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50 MB (Vercel par request limit ~4.5 MB hai)
  },
});

// 4. Helper: request ki saari temp files delete karta hai
export const removeTempFiles = (req) => {
  const files = [
    ...(req.file ? [req.file] : []),
    ...Object.values(req.files || {}).flat(),
  ];

  files.forEach((file) => {
    try {
      if (file?.path && fs.existsSync(file.path)) fs.unlinkSync(file.path);
    } catch (err) {
      console.log("Temp file delete failed:", err.message);
    }
  });
};