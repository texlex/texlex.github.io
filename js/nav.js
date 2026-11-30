(function () {
  var nav = document.getElementById("siteNav");
  if (!nav) return;

  var toggle = nav.querySelector(".site-nav__toggle");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // Overlay nav turns solid once the page scrolls past the top
  if (nav.classList.contains("site-nav--overlay")) {
    var onScroll = function () {
      nav.classList.toggle("site-nav--overlay", window.scrollY < 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();
