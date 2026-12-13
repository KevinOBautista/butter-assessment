import { useEffect, useState } from "react";

type SearchResponse = { results: string[] };

export function useStateSearch(query: string, delay = 100) {
	const [results, setResults] = useState<string[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const q = query.trim();

	useEffect(() => {
		if (q === "") return;

		const controller = new AbortController();
		async function run() {
			setLoading(true);
			setError(null);
			try {
				const res = await fetch(`/api/states?q=${encodeURIComponent(q)}`, {
					signal: controller.signal,
				});
				if (!res.ok) throw new Error(`HTTP ${res.status}`);
				const data = (await res.json()) as SearchResponse;
				setResults(data.results);
			} catch (err) {
				if (err instanceof DOMException && err.name === "AbortError") return;
				setError("Couldn't load");
				setResults([]);
			} finally {
				if (!controller.signal.aborted) setLoading(false);
			}
		}

		const timer = setTimeout(() => void run(), delay);

		return () => {
			clearTimeout(timer);
			controller.abort();
		};
	}, [q, delay]);

	if (q === "") return { results: [], loading: false, error: null };
	return { results, loading, error };
}
