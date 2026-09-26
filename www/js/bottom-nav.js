/**
 * js/bottom-nav.js
 * Komponen Bottom Navigation. Menghubungkan navigasi SPA penuh tanpa reload.
 */
(function () {
    "use strict";

    var NAV_ITEMS = [
        { key: "cbt",     label: "Tes",     href: "index.html#cbt",     route: "cbt",      icon: iconCbt },
        { key: "belajar", label: "Belajar", href: "index.html#belajar", route: "belajar", icon: iconBook },
        { key: "kamus",   label: "Hafalan", href: "index.html#kamus",   route: "kamus",    icon: iconDict }
    ];

    var HOME_NAV_ITEMS = [
        { key: "obrolan", label: "Obrolan",    href: "index.html#obrolan", route: "obrolan", icon: iconObrolan },
        { key: "home",    label: "Depan",      href: "index.html#home",    route: "home",    icon: iconHome },
        { key: "profil",  label: "Pengaturan", href: "index.html#profil",  route: "profil",  icon: iconAccount }
    ];

    var HOME_ROUTES = ["home", "profil", "obrolan"];

    function svg(pathD) {
        return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" ' +
            'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
            pathD + '</svg>';
    }
    function iconBook()    { return svg('<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17Z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>'); }
    function iconCbt()     { return svg('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>'); }
    function iconDict()    { return svg('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17Z"/><path d="M9 7h6M9 11h4"/>'); }
    function iconHome()    { return svg('<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10"/>'); }
    function iconAccount() { return svg('<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7"/>'); }
    function iconObrolan() { return svg('<path d="M21 11.5a8.38 8.38 0 0 1-3.8 7 8.5 8.5 0 0 1-9.8-.4L3 21l1.9-4.9a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 1 1 17 0Z"/>'); }

    function resolveContext() {
        if (window.AppRouter && window.AppRouter.current()) {
            var route = window.AppRouter.current();
            if (HOME_ROUTES.indexOf(route) !== -1) {
                return { items: HOME_NAV_ITEMS, key: route };
            }
            var found = NAV_ITEMS.filter(function (i) { return i.route === route; })[0];
            if (found) return { items: NAV_ITEMS, key: found.key };
        }
        return null;
    }

    function applyVisibility(nav, ctx) {
        if (!nav) return;
        if (!ctx) {
            nav.style.display = "none";
            document.body.classList.remove("has-bottom-nav");
        } else {
            nav.style.display = "flex";
            document.body.classList.add("has-bottom-nav");
        }
    }

    function renderItems(nav, ctx) {
        nav.innerHTML = "";
        if (!ctx) return;

        ctx.items.forEach(function (item) {
            var a = document.createElement("a");
            a.href = item.href;
            a.dataset.navKey = item.key;
            a.className = "md-bottom-nav__item" + (item.key === ctx.key ? " is-active" : "");
            a.innerHTML =
                '<span class="md-bottom-nav__icon">' + item.icon() + '</span>' +
                '<span class="md-bottom-nav__label">' + item.label + '</span>';

            if (item.route && window.AppRouter) {
                a.addEventListener("click", function (e) {
                    e.preventDefault();
                    window.AppRouter.navigate(item.route);
                });
            }

            nav.appendChild(a);
        });
    }

    function buildNav() {
        var nav = document.createElement("nav");
        nav.className = "md-bottom-nav";
        nav.setAttribute("role", "navigation");
        nav.setAttribute("aria-label", "Navigasi utama");

        var ctx = resolveContext();
        renderItems(nav, ctx);
        applyVisibility(nav, ctx);

        return nav;
    }

    function refresh() {
        var nav = document.querySelector(".md-bottom-nav");
        if (!nav) return;

        var ctx = resolveContext();
        renderItems(nav, ctx);
        applyVisibility(nav, ctx);
    }

    document.addEventListener("DOMContentLoaded", function () {
        if (document.querySelector(".md-bottom-nav")) return;
        document.body.appendChild(buildNav());
    });

    window.AppBottomNav = { refresh: refresh };
})();