import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import cors from "./config/cors.js";
import routes from "./routes/index.js";
import rateLimiter from "./middlewares/rateLimiter.js";
import { notFound, errorHandler } from "./middlewares/errorHandler.js";

dotenv.config();

const app = express();

// cross-origin agar <img> di localhost:5173 bisa load /uploads dari :5001
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
);
app.use(cors);
app.use(rateLimiter);
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get('/health',(req,res)=>{
    res.status(200).json({
        message: "oke",
        uptime: process.uptime(),
    });
})

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// File hasil upload bisa dibuka di: http://localhost:5001/uploads/nama-file.jpg
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

export default app;