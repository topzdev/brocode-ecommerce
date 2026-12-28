const input_number = (e) => {
	const inp = e.children[0];
	const plus = e.children[1].children[0];
	const minus = e.children[1].children[1];
	if (!inp || inp.dataset.bound === "1") {
		return;
	}
	inp.dataset.bound = "1";

	plus.addEventListener("click", (event) => {
		event.preventDefault();
		const max = parseInt(inp.getAttribute("max") || "50", 10);
		const value = parseInt(inp.value, 10) || 1;
		if (value < max) {
			inp.value = value + 1;
			inp.dispatchEvent(new Event("change", { bubbles: true }));
		}
	});
	minus.addEventListener("click", (event) => {
		event.preventDefault();
		const min = parseInt(inp.getAttribute("min") || "1", 10);
		const value = parseInt(inp.value, 10) || 1;
		if (value > min) {
			inp.value = value - 1;
			inp.dispatchEvent(new Event("change", { bubbles: true }));
		}
	});
};
