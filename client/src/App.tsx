import { Typeahead } from "./components/Typeahead";
import "./App.css";

function App() {
	return (
		<>
			<div className="p-8">
				<h1 className="text-2xl font-bold mb-4">Frontend Typeahead</h1>
				<Typeahead onSelect={() => {}} />
			</div>
		</>
	);
}

export default App;
