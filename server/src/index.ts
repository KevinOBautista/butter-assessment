import "dotenv/config";
import express from "express";
import helmet from "helmet";
import path from "node:path";
import { statesRouter } from "./routes/states.js";
import { emailsRouter } from "./routes/emails.js";
import type { NextFunction, Request, Response } from "express";

const app = express();
app.set("trust proxy", 1);
app.use(helmet());
app.use(express.json({ limit: "10kb" }));
console.log("mounting /api/states");
app.use("/api/states", statesRouter);
app.use("/emails", emailsRouter);

const clientDist = path.resolve(import.meta.dirname, "../../client/dist");
app.use(express.static(clientDist));
app.use((req, res, next) => {
	if (req.method !== "GET") return next();
	res.sendFile(path.join(clientDist, "index.html"));
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => console.log(`Listening on ${port}`));
