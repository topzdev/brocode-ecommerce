var header = document.getElementById("navbar");
if (header) {
	var sticky = header.offsetTop + 300;
	window.onscroll = function () {
		if (window.pageYOffset > sticky) {
			header.classList.add("sticky");
		} else {
			header.classList.remove("sticky");
		}
	};
}
