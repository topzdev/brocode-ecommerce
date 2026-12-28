$(document).ready(function () {
	if ($("#review-input").length && $.fn.starRating) {
		$("#review-input").starRating({
			starSize: 30,
			useFullStars: true,
			activeColor: "#FFC200",
			ratedColor: "#FFC200",
			callback: function (currentRating) {
				$("#review-value").val(currentRating);
			},
		});
	}
});

$(function () {
	if ($(".overview-zoom").length && $.fn.imagezoomsl) {
		$(".overview-zoom").imagezoomsl({
			stepzoom: 0.5,
			zoomrange: [2, 2],
			zoomstart: 2,
			disablewheel: true,
		});
	}
});
