$(document).ready(function () {
	if (!$("#show-list").length || !$("#show-main").length) {
		return;
	}
	$("#show-list")
		.not(".slick-initialized")
		.slick({
			vertical: true,
			arrows: true,
			dot: false,
			swipe: true,
			asNavFor: "#show-main",
			verticalSwiping: true,
			focusOnSelect: true,
			centerMode: true,
		});
	$("#show-main")
		.not(".slick-initialized")
		.slick({
			arrows: true,
			dot: true,
			fade: true,
			asNavFor: "#show-list",
		});
});
