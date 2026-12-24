(function () {
  var grid = document.getElementById("app-grid");
  if (!grid || typeof APPS === "undefined") return;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function card(app) {
    var art = el("article", "card");

    var head = el("div", "card-head");
    var icon = el("img", "app-icon");
    icon.src = app.icon;
    icon.alt = "";
    icon.width = 64;
    icon.height = 64;
    icon.loading = "lazy";
    head.appendChild(icon);

    var titleBox = el("div", "card-title");
    titleBox.appendChild(el("h3", "app-name", app.name));
    titleBox.appendChild(el("span", "app-version", "Version " + app.version));
    head.appendChild(titleBox);
    art.appendChild(head);

    art.appendChild(el("p", "app-desc", app.description));

    if (app.tags && app.tags.length) {
      var tags = el("ul", "tags");
      app.tags.forEach(function (t) {
        tags.appendChild(el("li", "tag", t));
      });
      art.appendChild(tags);
    }

    var actions = el("div", "actions");
    var dl = el("a", "btn btn-primary");
    dl.href = app.file;
    dl.setAttribute("download", "");
    dl.innerHTML =
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>' +
      '<span>Download APK</span>';
    actions.appendChild(dl);

    if (app.extra && app.extra.href) {
      var extra = el("a", "btn btn-ghost", app.extra.label);
      extra.href = app.extra.href;
      extra.target = "_blank";
      extra.rel = "noopener";
      actions.appendChild(extra);
    }
    art.appendChild(actions);

    art.appendChild(el("p", "meta", [app.android, app.size].join(" \u00b7 ")));
    return art;
  }

  APPS.slice()
    .sort(function (a, b) {
      return a.name.localeCompare(b.name, "en", { sensitivity: "base" });
    })
    .forEach(function (app) {
      grid.appendChild(card(app));
    });

  var count = document.getElementById("app-count");
  if (count) count.textContent = APPS.length + (APPS.length === 1 ? " app" : " apps");
})();
