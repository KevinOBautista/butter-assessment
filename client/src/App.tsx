import { Typeahead } from "./components/Typeahead";
import "./App.css";
import { useState } from "react";
import type { SubmitEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

function App() {
	const [selected, setSelected] = useState<string | null>(null);
	const [email, setEmail] = useState("");
	const [status, setStatus] = useState<Status>("idle");
	const [error, setError] = useState("");

	const submitHandler = async (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (!selected || status === "sending") return;

		setStatus("sending");
		setError("");

		try {
			const res = await fetch("/emails", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					to: email.trim(),
					subject: "hi",
					body: `Hello World! The US state selected is: ${selected}`,
				}),
			});

			if (!res.ok) {
				const data = (await res.json().catch(() => null)) as {
					error?: string;
				} | null;
				throw new Error(data?.error ?? `Request failed (${res.status})`);
			}

			setStatus("sent");
		} catch (err) {
			setStatus("error");
			setError(err instanceof Error ? err.message : "Something went wrong");
		}
	};

	return (
		<>
			<div className="p-8">
				<h1 className="text-2xl font-bold mb-4">Frontend Typeahead</h1>
				<Typeahead onSelect={setSelected} />
				<form className="mt-4 max-w-sm" onSubmit={(e) => void submitHandler(e)}>
					<label htmlFor="email" className="mb-2 block text-gray-700">
						Enter your email:
					</label>
					<input
						id="email"
						type="email"
						required
						value={email}
						onChange={(e) => {
							setEmail(e.target.value);
							setStatus("idle");
						}}
						className="w-full rounded-md border border-gray-300 px-3 py-2"
					/>
					<button
						type="submit"
						disabled={!selected || status === "sending"}
						className="mt-4 rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
					>
						{status === "sending" ? "Sending…" : "Submit"}
					</button>

					{selected ? (
						<p className="mt-4 text-gray-700">Selected state: {selected}</p>
					) : (
						<p className="mt-4 text-sm text-gray-500">
							Pick a state to enable sending.
						</p>
					)}
					{status === "sent" && (
						<p className="mt-2 text-green-700">Email sent to {email}.</p>
					)}
					{status === "error" && <p className="mt-2 text-red-700">{error}</p>}
				</form>
			</div>
		</>
	);
}

export default App;
