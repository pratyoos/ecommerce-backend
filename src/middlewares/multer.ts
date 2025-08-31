import multer, { memoryStorage } from "multer";
import { SIZE_LIMIT } from "../constants/constants";

const storage = memoryStorage();

const singleUpload = multer({
  storage,
  limits: {
    fileSize: SIZE_LIMIT, // 4 MB in bytes
  },
}).single("file");

export default singleUpload;
