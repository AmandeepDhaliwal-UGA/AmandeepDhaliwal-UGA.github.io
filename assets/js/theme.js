// Theme switcher: classic / dark / color-blind safe.
// The visitor's choice is remembered on their device.
(function () {
  var KEY = "site-theme";
  var root = document.documentElement;

  function initial() {
    try {
      var saved = localStorage.getItem(KEY);
      if (saved) return saved;
    } catch (e) {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "classic";
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    var buttons = document.querySelectorAll(".theme-switch button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-theme-choice") === theme ? "true" : "false");
    }
  }

  // Set before the page paints, to avoid a flash of the wrong colors.
  root.setAttribute("data-theme", initial());

  document.addEventListener("DOMContentLoaded", function () {
    apply(root.getAttribute("data-theme"));
    var buttons = document.querySelectorAll(".theme-switch button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var t = this.getAttribute("data-theme-choice");
        try { localStorage.setItem(KEY, t); } catch (e) {}
        apply(t);
      });
    }
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  });
})();
