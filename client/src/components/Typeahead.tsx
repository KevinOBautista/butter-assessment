import { useId, useState } from "react";
import type React from "react";
import { useStateSearch } from "../hooks/useStateSearch";

type TypeaheadProps = {
	onSelect: (value: string | null) => void;
	placeholder?: string;
};

export function Typeahead({
	onSelect,
	placeholder = "Search U.S. states",
}: TypeaheadProps) {
	const [query, setQuery] = useState("");
	const [isOpen, setIsOpen] = useState(false);
	const [activeIndex, setActiveIndex] = useState(-1);
	const { results, loading, error } = useStateSearch(query);

	const listboxId = useId();
	const optionId = (i: number) => `${listboxId}-option-${i}`;
	const showDropdown = isOpen && query.trim() !== "";

	function select(item: string) {
		setQuery(item);
		setIsOpen(false);
		onSelect(item);
	}

	function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
		setQuery(e.target.value);
		setIsOpen(true);
		setActiveIndex(-1);
		onSelect(null);
	}

	function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
		switch (e.key) {
			case "ArrowDown":
				e.preventDefault();
				setActiveIndex((i) => {
					const nextIndex = i + 1;
					return nextIndex >= results.length ? 0 : nextIndex;
				});
				break;
			case "ArrowUp":
				e.preventDefault();
				setActiveIndex((i) => {
					const nextIndex = i - 1;
					return nextIndex < 0 ? results.length - 1 : nextIndex;
				});
				break;
			case "Enter":
				if (isOpen && activeIndex >= 0 && activeIndex < results.length) {
					e.preventDefault();
					if (results[activeIndex]) {
						select(results[activeIndex]);
					}
				}
				break;
			case "Escape":
				setIsOpen(false);
				setActiveIndex(-1);
				break;
		}
	}

	return (
		<div className="relative w-full max-w-sm">
			<input
				type="text"
				role="combobox"
				aria-expanded={showDropdown}
				aria-controls={listboxId}
				aria-autocomplete="list"
				aria-activedescendant={
					activeIndex >= 0 ? optionId(activeIndex) : undefined
				}
				autoComplete="off"
				value={query}
				placeholder={placeholder}
				onChange={handleChange}
				onKeyDown={handleKeyDown}
				onBlur={() => setIsOpen(false)}
				className="w-full rounded-md border border-gray-300 px-3 py-2"
			/>

			{showDropdown && (
				<ul
					id={listboxId}
					role="listbox"
					className="absolute left-0 right-0 top-full z-10 mt-1 overflow-hidden rounded-md border border-gray-200 bg-white shadow"
				>
					{results.length === 0 ? (
						<li className="px-3 py-2 text-sm text-gray-500">
							{loading ? "Loading…" : (error ?? "No results")}
						</li>
					) : (
						results.map((item, i) => (
							<li
								key={item}
								id={optionId(i)}
								role="option"
								aria-selected={i === activeIndex}
								onMouseDown={(e) => {
									e.preventDefault();
									select(item);
								}}
								onMouseEnter={() => setActiveIndex(i)}
								className={`cursor-pointer px-3 py-2 text-sm ${
									i === activeIndex ? "bg-blue-100" : "hover:bg-gray-50"
								}`}
							>
								{item}
							</li>
						))
					)}
				</ul>
			)}
		</div>
	);
}
