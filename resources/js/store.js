(function () {
	const CART_KEY = "brocode_cart";
	const WISH_KEY = "brocode_wishlist";
	const USER_KEY = "brocode_user";
	const USERS_KEY = "brocode_users";
	const SHIPPING = 190;

	const CATALOG = [
		{
			id: "tee-selfies",
			title: "Trust no selfies tees",
			price: 350,
			image: "resources/images/sample-1.jpg",
			hover: "resources/images/sample-2.jpg",
			category: "tees",
			color: "black",
			sizes: ["Small", "Medium", "Large"],
		},
		{
			id: "dbz-pullover",
			title: "Penshoppe x dragon ball Z pullover",
			price: 899,
			image: "resources/images/over-2.jpg",
			hover: "resources/images/over-3.jpg",
			category: "tees",
			color: "blue",
			sizes: ["Medium", "Large", "XL"],
		},
		{
			id: "relaxed-tee",
			title: "Relaxed Tee With Print",
			price: 399,
			image: "resources/images/sample-3.webp",
			hover: "resources/images/sample-4.webp",
			category: "tees",
			color: "white",
			sizes: ["Small", "Medium", "XL"],
		},
		{
			id: "denim-shirt",
			title: "Classic denim shirt",
			price: 749,
			image: "resources/images/mens-denim-shirt-500x500.jpg",
			hover: "resources/images/over-4.jpg",
			category: "tees",
			color: "light-blue",
			sizes: ["Medium", "Large", "2XL"],
		},
		{
			id: "cargo-shorts",
			title: "Everyday cargo shorts",
			price: 459,
			image: "resources/images/bottom.jpg",
			hover: "resources/images/sample-2.jpg",
			category: "short",
			color: "black",
			sizes: ["Small", "Medium", "Large"],
		},
		{
			id: "chino-pants",
			title: "Slim chino pants",
			price: 629,
			image: "resources/images/over-5.jpg",
			hover: "resources/images/over-6.jpg",
			category: "pant",
			color: "red",
			sizes: ["Medium", "Large", "XL", "2XL"],
		},
		{
			id: "weekend-shorts",
			title: "Weekend drawstring shorts",
			price: 329,
			image: "resources/images/over-7.jpg",
			hover: "resources/images/over-1.jpg",
			category: "short",
			color: "purple",
			sizes: ["Small", "Large", "3XL"],
		},
		{
			id: "utility-pants",
			title: "Utility work pants",
			price: 689,
			image: "resources/images/over-1.jpg",
			hover: "resources/images/over-5.jpg",
			category: "pant",
			color: "white",
			sizes: ["Large", "XL", "2XL", "3XL"],
		},
	];

	const DEMO_USER = {
		firstName: "Demo",
		lastName: "Shopper",
		email: "demo@brocode.local",
		password: "DemoLocal123",
	};

	function read(key, fallback) {
		try {
			const raw = localStorage.getItem(key);
			return raw ? JSON.parse(raw) : fallback;
		} catch (err) {
			return fallback;
		}
	}

	function write(key, value) {
		localStorage.setItem(key, JSON.stringify(value));
	}

	function money(n) {
		return "₱" + Number(n).toFixed(2);
	}

	function toast(text) {
		let el = document.querySelector(".store-toast");
		if (!el) {
			el = document.createElement("div");
			el.className = "store-toast";
			document.body.appendChild(el);
		}
		el.textContent = text;
		clearTimeout(toast._t);
		toast._t = setTimeout(() => el.remove(), 1800);
	}

	function showMsg(host, text, ok) {
		if (!host) return;
		let el = host.querySelector(".store-msg");
		if (!el) {
			el = document.createElement("p");
			el.className = "store-msg";
			host.insertBefore(el, host.firstChild);
		}
		el.textContent = text;
		el.classList.toggle("store-msg--ok", !!ok);
		el.classList.toggle("store-msg--error", !ok);
	}

	function seedUsers() {
		const users = read(USERS_KEY, []);
		if (!users.some((u) => u.email === DEMO_USER.email)) {
			users.push(DEMO_USER);
			write(USERS_KEY, users);
		}
	}

	function currentUser() {
		return read(USER_KEY, null);
	}

	function cart() {
		return read(CART_KEY, []);
	}

	function wishlist() {
		return read(WISH_KEY, []);
	}

	function saveCart(items) {
		write(CART_KEY, items);
		updateBadges();
	}

	function saveWish(items) {
		write(WISH_KEY, items);
		updateBadges();
	}

	function findProduct(id) {
		return CATALOG.find((p) => p.id === id) || CATALOG[1];
	}

	function productFromCard(card) {
		if (!card) return CATALOG[0];
		const id = card.getAttribute("data-id");
		if (id) return findProduct(id);
		const title = ((card.querySelector(".title") || {}).textContent || "").trim().toLowerCase();
		return CATALOG.find((p) => title.indexOf(p.title.toLowerCase().slice(0, 12)) !== -1) || CATALOG[0];
	}

	function addToCart(product, qty, size, color) {
		const items = cart();
		const keySize = size || (product.sizes && product.sizes[0]) || "Medium";
		const keyColor = color || product.color || "black";
		const existing = items.find(
			(item) => item.id === product.id && item.size === keySize && item.color === keyColor
		);
		if (existing) {
			existing.qty += qty || 1;
		} else {
			items.push({
				id: product.id,
				title: product.title,
				price: product.price,
				image: product.image,
				qty: qty || 1,
				size: keySize,
				color: keyColor,
			});
		}
		saveCart(items);
		toast("Added to cart");
	}

	function addToWish(product) {
		const items = wishlist();
		if (!items.some((item) => item.id === product.id)) {
			items.push({
				id: product.id,
				title: product.title,
				price: product.price,
				image: product.image,
				size: (product.sizes && product.sizes[0]) || "Medium",
				color: product.color || "black",
			});
			saveWish(items);
			toast("Added to wishlist");
		} else {
			toast("Already in wishlist");
		}
	}

	function cartCount() {
		return cart().reduce((sum, item) => sum + item.qty, 0);
	}

	function updateBadges() {
		document.querySelectorAll('a[href="wishlist.html"] .badge--count, a[href="/wishlist.html"] .badge--count').forEach((el) => {
			el.textContent = String(wishlist().length);
			el.setAttribute("data-count", String(wishlist().length));
		});
		document.querySelectorAll("#btn-cart .badge--count").forEach((el) => {
			el.textContent = String(cartCount());
			el.setAttribute("data-count", String(cartCount()));
		});
	}

	function updateAuthNav() {
		const user = currentUser();
		document.querySelectorAll(".nav__others-link").forEach((list) => {
			if (!user) return;
			const login = list.querySelector('a[href="login.html"]');
			const register = list.querySelector('a[href="signup.html"]');
			if (login) {
				login.textContent = "My Account";
				login.setAttribute("href", "account.html");
			}
			if (register) {
				register.textContent = "Logout";
				register.setAttribute("href", "#logout");
				register.addEventListener("click", (e) => {
					e.preventDefault();
					localStorage.removeItem(USER_KEY);
					window.location.href = "index.html";
				});
			}
		});
	}

	function ensureSearchModal() {
		if (document.getElementById("search-modal")) return;
		const wrap = document.createElement("div");
		wrap.className = "search";
		wrap.id = "search-modal";
		wrap.innerHTML =
			'<button class="btn--icon cart__exit" id="search-exit" type="button">&times;</button>' +
			'<div class="container"><div class="col-12"><div class="search__holder">' +
			'<input type="text" class="inp inp--search" id="store-search-input" placeholder="Search any product here">' +
			'<button class="btn btn--primary col-2" type="button" id="store-search-btn">Search</button>' +
			"</div></div></div>";
		document.body.appendChild(wrap);
	}

	function bindSearch() {
		ensureSearchModal();
		const modal = document.getElementById("search-modal");
		const openBtn = document.getElementById("btn-search");
		const exitBtn = document.getElementById("search-exit");
		if (openBtn && modal && !openBtn.dataset.storeBound) {
			openBtn.dataset.storeBound = "1";
			openBtn.addEventListener("click", () => {
				modal.style.display = "flex";
			});
		}
		if (exitBtn && modal && !exitBtn.dataset.storeBound) {
			exitBtn.dataset.storeBound = "1";
			exitBtn.addEventListener("click", () => {
				modal.style.display = "none";
			});
		}
		const input = modal && (modal.querySelector("input") || document.getElementById("store-search-input"));
		const btn = modal && (modal.querySelector("button.btn--primary") || document.getElementById("store-search-btn"));
		function run() {
			const q = ((input && input.value) || "").trim();
			window.location.href = "collections.html" + (q ? "?q=" + encodeURIComponent(q) : "");
		}
		if (btn && !btn.dataset.storeBound) {
			btn.dataset.storeBound = "1";
			btn.addEventListener("click", run);
		}
		if (input && !input.dataset.storeBound) {
			input.dataset.storeBound = "1";
			input.addEventListener("keydown", (e) => {
				if (e.key === "Enter") run();
			});
		}
	}

	function fixLinks() {
		document.querySelectorAll('a[href=""]').forEach((a) => {
			a.setAttribute("href", "collections.html");
		});
		document.querySelectorAll('a[href="#"]').forEach((a) => {
			a.setAttribute("href", "collections.html");
		});
		document.querySelectorAll(".quick-category__link").forEach((a) => {
			a.setAttribute("href", "collections.html");
		});
		document.querySelectorAll(".list__link").forEach((a) => {
			const label = (a.textContent || "").trim().toLowerCase();
			if (label === "home") a.setAttribute("href", "index.html");
			else if (label === "account") a.setAttribute("href", "account.html");
			else if (label === "search") a.setAttribute("href", "collections.html");
			else a.setAttribute("href", "collections.html");
		});
		document.querySelectorAll(".footer__social a").forEach((a) => {
			a.setAttribute("href", "index.html");
		});
		document.querySelectorAll(".checkout__brand").forEach((a) => {
			a.setAttribute("href", "index.html");
		});
		document.querySelectorAll(".nav__brand").forEach((a) => {
			a.setAttribute("href", "index.html");
		});
	}

	function decorateCatalog() {
		const cards = document.querySelectorAll(".card--primary");
		cards.forEach((card, index) => {
			const product = CATALOG[index % CATALOG.length];
			card.setAttribute("data-id", product.id);
			card.setAttribute("data-category", product.category);
			card.setAttribute("data-color", product.color);
			card.setAttribute("data-sizes", product.sizes.join(","));
			card.setAttribute("data-price", String(product.price));
			card.setAttribute("data-title", product.title);
			const title = card.querySelector(".title");
			const price = card.querySelector(".price");
			const mainImg = card.querySelector(".card--primary__main-img img");
			const prevImg = card.querySelector(".card--primary__prev-img img");
			if (title) {
				title.textContent = product.title;
				title.setAttribute("href", "overview.html?id=" + product.id);
			}
			if (price) price.textContent = money(product.price);
			if (mainImg) mainImg.src = product.image;
			if (prevImg) prevImg.src = product.hover;
			card.querySelectorAll(".card--primary__link").forEach((a) => {
				a.setAttribute("href", "overview.html?id=" + product.id);
			});
		});
		document.querySelectorAll(".card--smol").forEach((card, index) => {
			const product = CATALOG[index % CATALOG.length];
			card.setAttribute("href", "overview.html?id=" + product.id);
		});
	}

	function bindCatalogActions() {
		document.querySelectorAll(".card--primary__button").forEach((btn) => {
			btn.removeAttribute("onclick");
			btn.addEventListener("click", (e) => {
				e.preventDefault();
				e.stopPropagation();
				const product = productFromCard(btn.closest(".card--primary"));
				window._storeSelected = product;
				if (typeof purchase_modal === "function" && document.getElementById("over-modal")) {
					fillModal(product);
					purchase_modal();
				} else {
					addToCart(product, 1);
				}
			});
		});
		document.querySelectorAll(".card--primary__tray .btn--icon").forEach((btn) => {
			btn.addEventListener("click", (e) => {
				e.preventDefault();
				e.stopPropagation();
				addToWish(productFromCard(btn.closest(".card--primary")));
			});
		});
		const modal = document.getElementById("over-modal");
		if (modal) {
			modal.querySelectorAll(".overview__add-cart a, .overview__add-cart button").forEach((el) => {
				el.addEventListener("click", (e) => {
					e.preventDefault();
					const product = window._storeSelected || CATALOG[1];
					const qtyInput = modal.querySelector(".inp--count input");
					const sizeSelect = modal.querySelector("select");
					const qty = qtyInput ? parseInt(qtyInput.value, 10) || 1 : 1;
					const size = sizeSelect ? sizeSelect.options[sizeSelect.selectedIndex].text : product.sizes[0];
					if ((el.textContent || "").toLowerCase().indexOf("wish") !== -1) {
						addToWish(product);
					} else {
						addToCart(product, qty, size, product.color);
					}
					if (typeof purchase_close === "function") purchase_close();
				});
			});
		}
	}

	function fillModal(product) {
		const modal = document.getElementById("over-modal");
		if (!modal) return;
		const title = modal.querySelector(".heading--title");
		const price = modal.querySelector(".overview__price");
		if (title) title.textContent = product.title;
		if (price) price.textContent = money(product.price);
		modal.querySelectorAll("img").forEach((img) => {
			img.src = product.image;
		});
	}

	function applyFilters() {
		const grid = document.querySelector(".collections__filter");
		if (!grid) return;
		const cards = Array.from(document.querySelectorAll(".col-lg-9 .card--primary"));
		const params = new URLSearchParams(window.location.search);
		const query = (params.get("q") || "").toLowerCase();
		const cats = checkedValues("#category-accord input");
		const sizes = checkedValues("#sizes-accord input");
		const colors = checkedValues("#color-accord input");
		let visible = 0;
		cards.forEach((card) => {
			const wrap = card.closest(".col-12") || card.parentElement;
			const title = (card.getAttribute("data-title") || "").toLowerCase();
			const cat = card.getAttribute("data-category");
			const color = card.getAttribute("data-color");
			const cardSizes = (card.getAttribute("data-sizes") || "")
				.split(",")
				.map((s) => s.toLowerCase());
			const matchQuery = !query || title.indexOf(query) !== -1;
			const matchCat = !cats.length || cats.indexOf(cat) !== -1;
			const matchSize = !sizes.length || sizes.some((s) => cardSizes.indexOf(s) !== -1);
			const matchColor = !colors.length || colors.indexOf(color) !== -1;
			const show = matchQuery && matchCat && matchSize && matchColor;
			wrap.classList.toggle("store-hidden", !show);
			if (show) visible += 1;
		});
		const count = document.querySelector(".collections__result-count b");
		if (count) count.textContent = String(visible);
		const empty = document.querySelector(".col-lg-9 .not-found");
		if (empty) empty.classList.toggle("is-visible", visible === 0);
		sortCards();
	}

	function checkedValues(selector) {
		return Array.from(document.querySelectorAll(selector))
			.filter((el) => el.checked)
			.map((el) => (el.id || el.name || "").toLowerCase().replace("color-", "").replace("size-", "").replace("cat-", ""));
	}

	function sortCards() {
		const select = document.getElementById("SortBy");
		const firstCard = document.querySelector(".col-lg-9 .card--primary");
		const row = firstCard ? firstCard.closest(".row") : null;
		if (!select || !row) return;
		const items = Array.from(row.children).filter((el) => el.querySelector(".card--primary"));
		const mode = select.value;
		items.sort((a, b) => {
			const ca = a.querySelector(".card--primary");
			const cb = b.querySelector(".card--primary");
			const pa = parseFloat(ca.getAttribute("data-price") || "0");
			const pb = parseFloat(cb.getAttribute("data-price") || "0");
			const ta = (ca.getAttribute("data-title") || "").toLowerCase();
			const tb = (cb.getAttribute("data-title") || "").toLowerCase();
			if (mode === "price-ascending") return pa - pb;
			if (mode === "price-descending") return pb - pa;
			if (mode === "title-descending") return tb.localeCompare(ta);
			if (mode === "title-ascending") return ta.localeCompare(tb);
			return 0;
		});
		items.forEach((el) => row.appendChild(el));
	}

	function bindFilters() {
		if (!document.querySelector(".collections__filter")) return;
		document.querySelectorAll(".collections__filter input[type=checkbox]").forEach((el) => {
			el.addEventListener("change", applyFilters);
		});
		const sort = document.getElementById("SortBy");
		if (sort) sort.addEventListener("change", applyFilters);
		const emptyBtn = document.querySelector(".col-lg-9 .not-found .btn");
		const emptyInput = document.querySelector(".col-lg-9 .not-found input");
		if (emptyBtn && emptyInput) {
			emptyBtn.addEventListener("click", () => {
				window.location.href = "collections.html?q=" + encodeURIComponent(emptyInput.value || "");
			});
		}
		applyFilters();
	}

	function currentOverviewProduct() {
		const params = new URLSearchParams(window.location.search);
		return findProduct(params.get("id") || "dbz-pullover");
	}

	function bindOverview() {
		if (!/overview\.html/i.test(location.pathname)) return;
		const page = document.querySelector("main .overview");
		if (!page) return;
		const product = currentOverviewProduct();
		const title = page.querySelector(".heading--title");
		const price = page.querySelector(".overview__price");
		if (title) title.textContent = product.title;
		if (price) price.textContent = money(product.price);
		page.querySelectorAll(".overview__images img").forEach((img) => {
			img.src = product.image;
			if (img.dataset) img.dataset.large = product.image;
		});
		const addBtn = page.querySelector(".overview__add-cart .btn, .overview__add-cart button");
		if (addBtn && !page.querySelector(".overview__add-wish")) {
			const wish = document.createElement("button");
			wish.type = "button";
			wish.className = "btn btn--primary btn--primary-rev w-100 overview__add-wish";
			wish.textContent = "Add to Wishlist";
			addBtn.parentElement.appendChild(wish);
			wish.addEventListener("click", () => addToWish(product));
		}
		if (addBtn) {
			addBtn.addEventListener("click", (e) => {
				e.preventDefault();
				const qtyInput = page.querySelector(".inp--count input");
				const sizeSelect = page.querySelector("select");
				const qty = qtyInput ? parseInt(qtyInput.value, 10) || 1 : 1;
				const size = sizeSelect ? sizeSelect.options[sizeSelect.selectedIndex].text : product.sizes[0];
				addToCart(product, qty, size, product.color);
			});
		}
		const reviewBtn = document.querySelector("#reviews .btn--primary");
		if (reviewBtn) {
			reviewBtn.addEventListener("click", (e) => {
				e.preventDefault();
				toast("Review saved locally for this demo");
			});
		}
	}

	function renderCart() {
		const host = document.querySelector(".cart__cart");
		if (!host || !document.querySelector(".cart__summary")) return;
		host.querySelectorAll(".cart__item").forEach((el) => el.remove());
		const empty = host.querySelector(".not-found");
		const items = cart();
		if (empty) empty.classList.toggle("is-visible", items.length === 0);
		items.forEach((item, index) => {
			const row = document.createElement("div");
			row.className = "cart__item row mb-1";
			row.innerHTML =
				'<div class="col-5 cart__title"><div class="img"><img class="img-fit" src="' +
				item.image +
				'" alt=""></div><div class="info"><a href="overview.html?id=' +
				item.id +
				'">' +
				item.title +
				"</a><p><small>" +
				item.color +
				" / " +
				item.size +
				"</small></p></div></div>" +
				'<div class="col-2 cart__price">' +
				money(item.price) +
				"</div>" +
				'<div class="col-2 cart__qty"><div class="inp inp--count"><input type="number" min="1" max="50" value="' +
				item.qty +
				'" data-index="' +
				index +
				'"><div><button type="button" data-v="+">+</button><button type="button" data-v="-">-</button></div></div></div>' +
				'<div class="col cart__price">' +
				money(item.price * item.qty) +
				"</div>" +
				'<div class="col-auto"><button type="button" data-remove="' +
				index +
				'">&Cross;</button></div>';
			host.insertBefore(row, empty);
			const count = row.querySelector(".inp--count");
			if (typeof input_number === "function") input_number(count);
			row.querySelector("input").addEventListener("change", (e) => {
				const next = cart();
				next[index].qty = Math.max(1, parseInt(e.target.value, 10) || 1);
				saveCart(next);
				renderCart();
				renderSummary();
			});
			row.querySelector("[data-remove]").addEventListener("click", () => {
				const next = cart();
				next.splice(index, 1);
				saveCart(next);
				renderCart();
				renderSummary();
			});
		});
		renderSummary();
		const checkoutBtn = document.querySelector(".cart__summary .btn--primary");
		if (checkoutBtn) {
			checkoutBtn.addEventListener("click", () => {
				if (!cart().length) {
					toast("Your cart is empty");
					return;
				}
				window.location.href = "checkout.html";
			});
		}
		if (empty) {
			const searchBtn = empty.querySelector("button");
			const searchInput = empty.querySelector("input");
			if (searchBtn && searchInput) {
				searchBtn.addEventListener("click", () => {
					window.location.href = "collections.html?q=" + encodeURIComponent(searchInput.value || "");
				});
			}
		}
	}

	function renderSummary() {
		const summary = document.querySelector(".cart__summary");
		if (!summary) return;
		const sub = cart().reduce((sum, item) => sum + item.price * item.qty, 0);
		const ship = cart().length ? 500 : 0;
		const nums = summary.querySelectorAll("li div");
		if (nums[0]) nums[0].textContent = money(sub);
		if (nums[1]) nums[1].textContent = money(ship);
		if (nums[2]) nums[2].textContent = money(sub + ship);
	}

	function renderWishlist() {
		const host = document.querySelector(".cart__cart");
		if (!host || document.querySelector(".cart__summary")) return;
		if (!/wishlist/i.test(document.title + (host.querySelector("h1") || {}).textContent)) {
			if (!document.querySelector(".cart__button")) return;
		}
		host.querySelectorAll(".cart__item").forEach((el) => el.remove());
		const empty = host.querySelector(".not-found");
		const items = wishlist();
		const heading = host.querySelector("h1");
		if (heading) heading.textContent = "Wishlist (" + items.length + ")";
		if (empty) empty.classList.toggle("is-visible", items.length === 0);
		items.forEach((item, index) => {
			const row = document.createElement("div");
			row.className = "cart__item row mb-1";
			row.innerHTML =
				'<div class="col-auto"><button type="button" data-remove="' +
				index +
				'">&Cross;</button></div>' +
				'<div class="col-7 cart__title"><div class="img"><img class="img-fit" src="' +
				item.image +
				'" alt=""></div><div class="info"><a href="overview.html?id=' +
				item.id +
				'">' +
				item.title +
				"</a><p><small>" +
				item.color +
				" / " +
				item.size +
				"</small></p></div></div>" +
				'<div class="col-2 cart__price">' +
				money(item.price) +
				"</div>" +
				'<div class="col cart__button"><button type="button" class="btn btn--primary" data-add="' +
				index +
				'">Add to Cart</button></div>';
			host.insertBefore(row, empty);
			row.querySelector("[data-remove]").addEventListener("click", () => {
				const next = wishlist();
				next.splice(index, 1);
				saveWish(next);
				renderWishlist();
			});
			row.querySelector("[data-add]").addEventListener("click", () => {
				addToCart(findProduct(item.id), 1, item.size, item.color);
			});
		});
	}

	function bindLogin() {
		const formHost = document.querySelector(".login__form");
		if (!formHost || !/login/i.test(document.title + location.pathname + (formHost.querySelector("h1") || {}).textContent)) {
			return;
		}
		if (!/Customer Login/i.test((formHost.querySelector("h1") || {}).textContent || "")) return;
		const email = formHost.querySelector('input[type="email"]');
		const password = formHost.querySelector('input[type="password"]');
		const button = formHost.querySelector("button.btn--primary");
		const forgot = formHost.querySelector(".btn--link");
		if (forgot) {
			forgot.addEventListener("click", (e) => {
				e.preventDefault();
				showMsg(formHost, "Demo reset: use demo@brocode.local / DemoLocal123", true);
			});
		}
		if (!button) return;
		button.addEventListener("click", (e) => {
			e.preventDefault();
			const users = read(USERS_KEY, []);
			const found = users.find(
				(u) => u.email === ((email && email.value) || "").trim().toLowerCase() && u.password === ((password && password.value) || "")
			);
			if (!email || !email.value || !password || !password.value) {
				showMsg(formHost, "Enter email and password.", false);
				return;
			}
			if (!found) {
				showMsg(formHost, "Those details do not match a local demo account.", false);
				return;
			}
			write(USER_KEY, { firstName: found.firstName, lastName: found.lastName, email: found.email });
			showMsg(formHost, "Logged in. Redirecting…", true);
			setTimeout(() => {
				window.location.href = "account.html";
			}, 400);
		});
	}

	function bindRegister() {
		const formHost = document.querySelector(".login__form");
		if (!formHost || !/Customer Register/i.test((formHost.querySelector("h1") || {}).textContent || "")) return;
		const inputs = formHost.querySelectorAll("input");
		const button = formHost.querySelector("button.btn--primary");
		if (!button) return;
		button.addEventListener("click", (e) => {
			e.preventDefault();
			const firstName = (inputs[0] && inputs[0].value.trim()) || "";
			const lastName = (inputs[1] && inputs[1].value.trim()) || "";
			const email = ((inputs[2] && inputs[2].value) || "").trim().toLowerCase();
			const password = (inputs[3] && inputs[3].value) || "";
			const confirm = (inputs[4] && inputs[4].value) || "";
			if (!firstName || !lastName || !email || !password) {
				showMsg(formHost, "Fill in all required fields.", false);
				return;
			}
			if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
				showMsg(formHost, "Enter a valid email address.", false);
				return;
			}
			if (password.length < 6) {
				showMsg(formHost, "Password must be at least 6 characters.", false);
				return;
			}
			if (password !== confirm) {
				showMsg(formHost, "Passwords do not match.", false);
				return;
			}
			const users = read(USERS_KEY, []);
			if (users.some((u) => u.email === email)) {
				showMsg(formHost, "That email is already registered on this browser.", false);
				return;
			}
			users.push({ firstName, lastName, email, password });
			write(USERS_KEY, users);
			write(USER_KEY, { firstName, lastName, email });
			showMsg(formHost, "Account created. Redirecting…", true);
			setTimeout(() => {
				window.location.href = "account.html";
			}, 400);
		});
	}

	function bindAccount() {
		if (!document.querySelector(".account")) return;
		const user = currentUser();
		if (!user) {
			window.location.href = "login.html";
			return;
		}
		document.querySelectorAll(".paragraph--primary").forEach((p) => {
			const label = ((p.previousElementSibling && p.previousElementSibling.textContent) || "").toLowerCase();
			if (label.indexOf("first") !== -1) p.textContent = user.firstName;
			if (label.indexOf("last") !== -1) p.textContent = user.lastName;
			if (label.indexOf("email") !== -1) p.textContent = user.email;
		});
		const hello = document.querySelector(".nav__others-link li");
		if (hello && /hey/i.test(hello.textContent || "")) {
			hello.textContent = "Hey bro!, " + user.firstName;
		}
		const logout = document.querySelector('.account__sidebar a[href="index.html"]');
		if (logout) {
			logout.addEventListener("click", (e) => {
				e.preventDefault();
				localStorage.removeItem(USER_KEY);
				window.location.href = "index.html";
			});
		}
	}

	function renderCheckout() {
		const list = document.querySelector(".checkout__list");
		if (!list) return;
		const items = cart();
		list.innerHTML = "";
		if (!items.length) {
			list.innerHTML = '<p class="paragraph--primary">Your cart is empty. <a href="collections.html">Browse collections</a>.</p>';
		}
		items.forEach((item) => {
			const card = document.createElement("div");
			card.className = "card--checkout";
			card.innerHTML =
				'<div class="card--checkout__img-holder"><div class="card--checkout__img"><img src="' +
				item.image +
				'" alt=""></div><div class="card--checkout__quantity">' +
				item.qty +
				"</div></div>" +
				'<div class="card--checkout__main"><h3 class="card--checkout__title">' +
				item.title +
				'</h3><p class="card--checkout__price"><span>₱</span>' +
				item.price.toFixed(2) +
				"</p></div>" +
				'<p class="card--checkout__total"><span>₱</span>' +
				(item.price * item.qty).toFixed(2) +
				"</p>";
			list.appendChild(card);
		});
		const sub = items.reduce((sum, item) => sum + item.price * item.qty, 0);
		const ship = items.length ? SHIPPING : 0;
		const desc = document.querySelectorAll(".checkout__description li p");
		if (desc[0]) desc[0].innerHTML = "<span>₱</span>" + sub.toFixed(2);
		if (desc[1]) desc[1].innerHTML = "<span>₱</span>" + ship.toFixed(2);
		if (desc[2]) desc[2].innerHTML = "<span>₱</span>" + (sub + ship).toFixed(2);

		const user = currentUser();
		const guestBlock = document.querySelector("#checkout-form .checkout__tab");
		const loggedNote = Array.from(document.querySelectorAll("#checkout-form p")).find((p) =>
			/show this when user logged/i.test(p.textContent || "")
		);
		if (loggedNote) loggedNote.style.display = user ? "block" : "none";
		const loginBox = document.querySelector("#checkout-form .card--checkout__title");
		if (user && loginBox) {
			loginBox.textContent = "Hello, " + user.firstName + " " + user.lastName;
			const contact = document.querySelector(".card--checkout__price");
			if (contact) contact.textContent = user.email;
			const email = document.getElementById("email");
			if (email) email.value = user.email;
		}

		const loginBtn = document.querySelector('#checkout-form button.btn--primary');
		if (loginBtn && /login/i.test(loginBtn.textContent || "")) {
			loginBtn.type = "button";
			loginBtn.addEventListener("click", () => {
				const email = (document.getElementById("email") || {}).value || "";
				const password = (document.getElementById("password") || {}).value || "";
				const users = read(USERS_KEY, []);
				const found = users.find((u) => u.email === email.trim().toLowerCase() && u.password === password);
				if (!found) {
					toast("Use a local demo account to log in");
					return;
				}
				write(USER_KEY, { firstName: found.firstName, lastName: found.lastName, email: found.email });
				toast("Logged in");
				window.location.reload();
			});
		}

		document.querySelectorAll(".checkout__review li p").forEach((p, idx) => {
			if (idx % 3 === 0) p.dataset.review = "contact";
		});
	}

	window.BrocodeStore = {
		cart: cart,
		clearCart: function () {
			saveCart([]);
		},
		currentUser: currentUser,
		toast: toast,
		SHIPPING: SHIPPING,
	};

	document.addEventListener("DOMContentLoaded", function () {
		seedUsers();
		fixLinks();
		decorateCatalog();
		bindCatalogActions();
		bindSearch();
		bindFilters();
		bindOverview();
		updateBadges();
		updateAuthNav();
		if (document.querySelector(".cart__summary")) renderCart();
		if (document.querySelector(".cart__button") || /wishlist/i.test(location.pathname)) renderWishlist();
		bindLogin();
		bindRegister();
		bindAccount();
		renderCheckout();
		document.querySelectorAll(".inp--count").forEach((el) => {
			if (typeof input_number === "function") input_number(el);
		});
	});
})();
