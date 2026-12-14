(function () {
  "use strict";
  var site = window.SITE;
  var data = Object.assign({ site: site }, window.TEXTS);
  var page = document.body.dataset.page;
  var lat = site.coords.lat, lng = site.coords.lng;
  var links = {
    phone: site.phoneHref,
    instagram: site.instagram,
    route: "https://www.google.com/maps/dir/?api=1&destination=" + lat + "," + lng,
    map: "https://maps.google.com/maps?q=" + lat + "," + lng + "&z=17&hl=uk&output=embed"
  };

  // Шлях "a.b" — від кореня, ".b" — від поточного елемента списку, "." — сам елемент.
  function get(path, item) {
    var obj = path.charAt(0) === "." ? item : data;
    return path.split(".").filter(Boolean).reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
  }

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    if (text != null) node.textContent = text;
    return node;
  }

  function setPhoto(box, file, alt) {
    if (!file) {
      box.classList.add("photo--empty");
      box.setAttribute("role", "img");
      box.setAttribute("aria-label", "Місце для фото");
      return;
    }
    box.appendChild(el("img", { src: "../assets/photos/" + file, alt: alt || "", loading: "lazy" }));
  }

  function bind(root, item) {
    root.querySelectorAll("[data-t]").forEach(function (n) { n.textContent = get(n.dataset.t, item); });
    root.querySelectorAll("[data-href]").forEach(function (n) { n.setAttribute("href", get(n.dataset.href, item)); });
    root.querySelectorAll("[data-link]").forEach(function (n) { n.setAttribute("href", links[n.dataset.link]); });
    root.querySelectorAll("[data-map]").forEach(function (n) { n.src = links.map; });
    root.querySelectorAll("[data-photo]").forEach(function (n) {
      setPhoto(n, get(n.dataset.photo, item), item && item.name);
    });
    root.querySelectorAll("[data-photo-key]").forEach(function (n) {
      setPhoto(n, site.photos[get(n.dataset.photoKey, item)], "");
    });
    // Списки — в кінці: їхні елементи вже прив’язані, повторно обходити їх не можна.
    root.querySelectorAll("[data-each]").forEach(function (list) {
      var tpl = list.querySelector("template");
      (get(list.dataset.each, item) || []).forEach(function (entry) {
        var frag = tpl.content.cloneNode(true);
        bind(frag, entry);
        list.appendChild(frag);
      });
    });
  }

  function navHtml() {
    return data.menu.map(function (m) {
      var current = m.page === page ? ' aria-current="page"' : "";
      return '<li><a href="' + m.page + '.html"' + current + ">" + m.label + "</a></li>";
    }).join("");
  }

  var header = document.querySelector("[data-header]");
  header.innerHTML =
    '<div class="wrap header-row">' +
      '<div class="brand-box"><a class="brand" href="index.html" data-t="site.name"></a>' +
      '<span class="demo-badge" data-t="ui.demo"></span></div>' +
      '<button class="burger" type="button" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button>' +
      '<nav id="nav" class="nav"><ul>' + navHtml() + "</ul>" +
        '<a class="nav-phone" data-link="phone" data-t="site.phone"></a></nav>' +
    "</div>";
  header.querySelector(".burger").setAttribute("aria-label", data.ui.menu);

  document.querySelector("[data-footer]").innerHTML =
    '<div class="wrap footer-grid">' +
      "<div><strong data-t=\"site.name\"></strong><p data-t=\"site.address\"></p>" +
        '<p><a data-link="phone" data-t="site.phone"></a></p>' +
        '<p><a data-link="instagram" target="_blank" rel="noopener">Instagram</a></p></div>' +
      '<ul data-each="site.schedule"><template><li><span data-t=".days"></span>: <span data-t=".hours"></span></li></template></ul>' +
      "<ul>" + navHtml() + "</ul>" +
      '<p class="footer-note"><span class="demo-badge" data-t="ui.demo"></span> <a href="../index.html" data-t="ui.otherDesigns"></a></p>' +
    "</div>";

  var sticky = el("a", { class: "sticky-book btn btn--primary", href: page === "zapys" ? "#booking-form" : "zapys.html" }, data.ui.book);
  document.body.appendChild(sticky);

  bind(document, null);

  var burger = header.querySelector(".burger");
  function toggleMenu(open) {
    burger.setAttribute("aria-expanded", String(open));
    header.classList.toggle("is-open", open);
  }
  burger.addEventListener("click", function () { toggleMenu(burger.getAttribute("aria-expanded") !== "true"); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && header.classList.contains("is-open")) { toggleMenu(false); burger.focus(); }
  });

  document.querySelectorAll("form[data-netlify]").forEach(function (form) {
    var status = form.querySelector(".form-status");
    var button = form.querySelector("[type=submit]");
    var phone = form.querySelector("[type=tel]");
    if (phone) {
      phone.addEventListener("input", function () {
        var digits = phone.value.replace(/\D/g, "").length;
        phone.setCustomValidity(digits >= 10 && digits <= 15 ? "" : "Вкажіть номер повністю, наприклад 068 000 00 00");
      });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      button.disabled = true;
      status.textContent = "Надсилаємо…";
      status.className = "form-status";
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString()
      }).then(function (res) {
        if (!res.ok) throw new Error(res.status);
        form.reset();
        status.textContent = get(form.dataset.success) + " " + data.ui.formDemo;
        status.classList.add("is-ok");
      }).catch(function () {
        status.textContent = data.ui.formError + " " + site.phone;
        status.classList.add("is-error");
      }).then(function () { button.disabled = false; });
    });
  });
})();
