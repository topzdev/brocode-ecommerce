let modal = document.getElementById("over-modal");
let modal_exit = document.getElementById("modal-exit");

if (modal_exit) {
	modal_exit.addEventListener("click", () => purchase_close());
}

if (modal) {
	modal.addEventListener("keypress", (e) => {
		if (e.keyCode == 27) {
			purchase_close();
		}
	});
}

function purchase_modal() {
	if (!modal) {
		return;
	}
	modal.classList.add("modal-show");
	modal.focus();
	scroll_lock("hidden");
}

function purchase_close() {
	if (!modal) {
		return;
	}
	modal.classList.remove("modal-show");
	scroll_lock("auto");
}

function scroll_lock(mode) {
	document.body.style.overflow = mode;
}

let search = document.getElementById("search-modal");
let search_exit = document.getElementById("search-exit");
let search_open = document.getElementById("btn-search");

if (search_exit && search) {
	search_exit.addEventListener("click", () => (search.style.display = "none"));
}
if (search_open && search) {
	search_open.addEventListener("click", () => (search.style.display = "flex"));
}
