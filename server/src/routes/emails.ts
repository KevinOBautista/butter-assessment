import { Router } from "express";
import type { Request, Response } from "express";
import { rateLimit } from "express-rate-limit";

import { z } from "zod";
import { sendEmail } from "../email.js";

const EmailSchema = z.object({
	to: z.string().trim().max(254),
	subject: z.string().trim().min(1).max(200),
	body: z.string().trim().min(1).max(5000),
});

const limiter = rateLimit({
	windowMs: 60_000,
	limit: 5,
	message: { error: "Too many requests, try again in a minute" },
});

export const emailsRouter = Router();

emailsRouter.post("/", limiter, async (req: Request, res: Response) => {
	const parsed = EmailSchema.safeParse(req.body);
	if (!parsed.success) {
		res.status(400).json({
			error: "Invalid request body",
		});
		return;
	}

	try {
		await sendEmail(parsed.data);
		res.status(202).json({ status: "sent" });
	} catch (err) {
		console.error(err);
		res.status(502).json({ error: "Failed to send email" });
	}
});
