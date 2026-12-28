var form = $("#checkout-form").show();

function checkoutEmail() {
	return (($("#email").val() || "") + "").trim();
}

function checkoutReadyForShipping() {
	const first = ($("#firstname").val() || "").trim();
	const last = ($("#lastname").val() || "").trim();
	const location = ($("#location").val() || "").trim();
	const barangay = ($("#barangay").val() || "").trim();
	const postal = ($("#postal").val() || "").trim();
	if (!checkoutEmail() || !first || !last || !location || !barangay || !postal) {
		alert("Fill in contact and shipping details before continuing.");
		return false;
	}
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(checkoutEmail())) {
		alert("Enter a valid email address.");
		return false;
	}
	$(".checkout__review").each(function () {
		const rows = $(this).find("p");
		if (rows[0]) rows[0].textContent = checkoutEmail();
		if (rows[1]) {
			rows[1].textContent =
				location + ", " + barangay + ", " + postal + ", Philippines";
		}
	});
	return true;
}

form.steps({
	headerTag: ".checkout__bread",
	bodyTag: "section",
	enableAllSteps: false,
	startIndex: 0,
	onStepChanging: function (event, currentIndex, newIndex) {
		if (newIndex > currentIndex && currentIndex === 0) {
			return checkoutReadyForShipping();
		}
		if (newIndex > currentIndex && currentIndex === 1) {
			if (!$("input[name=method]:checked").length) {
				$("#lbl-lbc").prop("checked", true);
			}
		}
		return true;
	},
	onFinishing: function () {
		const items = window.BrocodeStore ? window.BrocodeStore.cart() : [];
		if (!items.length) {
			alert("Your cart is empty.");
			return false;
		}
		if (!$("#payment-value").val()) {
			$("#payment-value").val("paypal-method");
		}
		return true;
	},
	onFinished: function () {
		if (window.BrocodeStore) {
			window.BrocodeStore.clearCart();
			window.BrocodeStore.toast("Demo order placed");
		}
		alert("Demo checkout complete. No payment was taken.");
		window.location.href = "index.html";
	},
});

var paymentField = document.getElementById("field-method");
var paymentValue = document.getElementById("payment-value");

if (paymentField && paymentValue) {
	paymentField.addEventListener("click", (e) => {
		var target = e.target;
		if (target.getAttribute("data-method")) {
			Array.from(paymentField.children).forEach((item) => {
				item.children[0].classList.remove("method-selected");
			});
			target.classList.add("method-selected");
		} else if (target.parentElement.getAttribute("data-method")) {
			Array.from(paymentField.children).forEach((item) => {
				item.children[0].classList.remove("method-selected");
			});
			target.parentElement.classList.add("method-selected");
		}
		paymentValue.value =
			target.getAttribute("data-method") ||
			target.parentElement.getAttribute("data-method");
	});
}
