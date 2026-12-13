import { useState } from "react";
import { Typeahead } from "./components/Typeahead";
import "./App.css";

function App() {
	const [selected, setSelected] = useState<string | null>(null);

	return (
		<>
			<div className="p-8">
				<h1 className="text-2xl font-bold mb-4">Frontend Typeahead</h1>
				<Typeahead onSelect={setSelected} />
			</div>
		</>
	);
}

export default App;
