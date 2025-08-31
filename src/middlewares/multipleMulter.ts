import multer, { memoryStorage } from "multer";
import { SIZE_LIMIT } from "../constants/constants";

const storage = memoryStorage();

const multipleUpload = multer({
  storage,
  limits: {
    fileSize: SIZE_LIMIT, // Limit: 4 MB per image
    files: 5, // Optional: Limit to max 5 images
  },
}).array("images", 5); // "images" is the field name in the form

export default multipleUpload;
