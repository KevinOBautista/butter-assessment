type SendEmailInput = { to: string; subject: string; body: string };

export async function sendEmail({
	to,
	subject,
	body,
}: SendEmailInput): Promise<void> {
	const apiKey = process.env.BREVO_API_KEY;
	const fromEmail = process.env.EMAIL_FROM;
	if (!apiKey || !fromEmail) throw new Error("Email env vars not set");

	const res = await fetch("https://api.brevo.com/v3/smtp/email", {
		method: "POST",
		headers: {
			"api-key": apiKey,
			"content-type": "application/json",
			accept: "application/json",
		},
		body: JSON.stringify({
			sender: { name: "Kevin from Butter", email: fromEmail },
			to: [{ email: to }],
			subject,
			textContent: body,
		}),
	});

	if (!res.ok) {
		const detail = await res.text();
		throw new Error(`Brevo ${res.status}: ${detail}`);
	}
}
