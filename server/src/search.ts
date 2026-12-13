import { STATES } from "./states.js";
export function searchStates(query: string, limit = 8): string[] {
	const lowerQuery = query.toLowerCase().trim();
	if (lowerQuery === "") return [];

	return STATES.filter((state) => state.toLowerCase().includes(lowerQuery))
		.sort((a, b) => a.localeCompare(b))
		.slice(0, limit);
}
