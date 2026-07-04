import multer from "multer";
import fs from "fs";

// Ensure local uploads directory exists to prevent storage write crashes
if (!fs.existsSync("uploads/")) {
  fs.mkdirSync("uploads/");
}

// Configure file storage settings
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // store files in uploads folder
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

export default upload;