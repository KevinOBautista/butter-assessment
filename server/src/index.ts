import "dotenv/config";
import express from "express";
import helmet from "helmet";
import path from "node:path";
import { statesRouter } from "./routes/states.js";

const app = express();
app.use(helmet());
app.use(express.json({ limit: "10kb" }));
console.log("mounting /api/states");
app.use("/api/states", statesRouter);
// app.post("/emails", ...)

const clientDist = path.resolve(import.meta.dirname, "../../client/dist");
app.use(express.static(clientDist));
app.use((req, res, next) => {
	if (req.method !== "GET") return next();
	res.sendFile(path.join(clientDist, "index.html"));
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => console.log(`Listening on ${port}`));
