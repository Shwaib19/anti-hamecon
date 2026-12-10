import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { config } from "./config/env.js";
import { apiRouter } from "./routes/index.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

// Derrière un reverse proxy (Coolify/Traefik, Caddy, Nginx, Vercel), req.secure doit refléter le HTTPS du client
app.set("trust proxy", 1);

app.use(cors({ origin: config.corsOrigin, credentials: true }));
app.use(express.json());
app.use(cookieParser(config.admin.sessionSecret));

app.use("/api", apiRouter);

app.use(errorHandler);

export default app;
