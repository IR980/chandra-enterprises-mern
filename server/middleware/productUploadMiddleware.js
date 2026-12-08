import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

// Cloudinary storage configuration for product images
const storage = new CloudinaryStorage({
  cloudinary,

  params: {
    folder: "chandra-enterprises/products",

    allowed_formats: ["jpg", "jpeg", "png", "webp"],

    // Generate a unique filename for every uploaded image
    public_id: (req, file) => {
      const originalName = file.originalname
        .split(".")
        .slice(0, -1)
        .join(".")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      return `${Date.now()}-${originalName || "product"}`;
    },

    resource_type: "image",
  },
});

// File validation
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
  ];

  if (allowedMimeTypes.includes(file.mimetype)) {
    return cb(null, true);
  }

  cb(new Error("Only JPG, JPEG, PNG and WEBP images are allowed."), false);
};

// Multer configuration
const productUpload = multer({
  storage,

  fileFilter,

  limits: {
    fileSize: 5 * 1024 * 1024, // Maximum 5 MB
  },
});

export default productUpload;
