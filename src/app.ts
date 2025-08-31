import express, { Application } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import morgan from "morgan";
import ErrorHandler from "./middlewares/error";
import { basePage } from './utils/basePage'

const app: Application = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: process.env.CORS_ORIGIN ? JSON.parse(process.env.CORS_ORIGIN) : "*",
  credentials: true,
}));
app.use(morgan("dev"));

import authRoutes from "./routes/auth.route.js";
import productRoutes from "./routes/product.route.js";
import reviewRoutes from "./routes/reviews.route.js";
import orderRoutes from "./routes/order.route.js";
import fileRoutes from "./routes/file.route.js";
import galleryRoutes from "./routes/gallery.routes.js";

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/reviews", reviewRoutes);
app.use("/api/v1/orders", orderRoutes);
app.use("/api/v1/file", fileRoutes);
app.use("/api/v1/gallery", galleryRoutes);


app.get("/", (req, res) => res.send(basePage()));

// Error handling middleware should be last
app.use(ErrorHandler);

export default app;