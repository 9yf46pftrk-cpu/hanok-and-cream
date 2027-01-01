/* Hanok & Cream — category filter for the home page guide cards. */
(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".card[data-category]"));
  var status = document.querySelector(".filter-status");
  if (!buttons.length || !cards.length) return;

  function applyFilter(category) {
    var visible = 0;
    cards.forEach(function (card) {
      var show = category === "all" || card.getAttribute("data-category") === category;
      card.hidden = !show;
      if (show) visible += 1;
    });
    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-filter") === category));
    });
    if (status) {
      status.textContent = visible + (visible === 1 ? " guide" : " guides") +
        (category === "all" ? " in total." : " in this category.");
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.getAttribute("data-filter"));
    });
  });

  applyFilter("all");
})();
