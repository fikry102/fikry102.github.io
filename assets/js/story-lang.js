(function () {
  var root = document.querySelector("[data-story-root]");
  if (!root) return;

  var siteTitle = root.getAttribute("data-site-title") || "";

  function apply(lang, updateUrl) {
    if (lang !== "en") lang = "zh";
    root.setAttribute("data-lang", lang);

    var buttons = root.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute("data-set-lang") === lang;
      buttons[i].classList.toggle("is-active", on);
      buttons[i].setAttribute("aria-pressed", on ? "true" : "false");
    }

    var title = root.getAttribute(lang === "en" ? "data-title-en" : "data-title-zh");
    if (title) document.title = siteTitle ? title + " | " + siteTitle : title;

    try {
      localStorage.setItem("fikry-story-lang", lang);
    } catch (e) {}

    if (updateUrl && window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      if (lang === "en") url.searchParams.set("lang", "en");
      else url.searchParams.delete("lang");
      window.history.replaceState(null, "", url);
    }
  }

  apply(root.getAttribute("data-lang") || "zh", false);

  root.addEventListener("click", function (event) {
    var button = event.target.closest("[data-set-lang]");
    if (!button || !root.contains(button)) return;
    apply(button.getAttribute("data-set-lang"), true);
  });
})();
