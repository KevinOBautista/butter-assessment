import { Router } from "express";
import type { Request, Response } from "express";
import { z } from "zod";
import { searchStates } from "../search.js";

const QuerySchema = z.object({
	q: z.string().max(50).default(""),
});

export const statesRouter = Router();

statesRouter.get("/", (req: Request, res: Response) => {
	const parsedQuery = QuerySchema.safeParse(req.query);
	if (!parsedQuery.success) {
		return res.status(400).json({
			error: "Invalid Query",
			// details: parsedQuery.error.issues.map(issue => ({})
		});
		return;
	}
	res.json({ results: searchStates(parsedQuery.data.q) });
});
