/**
 * js/router.js
 * Router SPA (hash-based) terintegrasi penuh untuk semua modul aplikasi.
 */
(function () {
    "use strict";

    var ROUTES = {
        "home": { title: "Beranda", render: null },
        "belajar": { title: "Belajar", render: null },
        "profil": { title: "Profil", render: null },
        "obrolan": { title: "Obrolan", render: null },
        "cbt": { title: "Tes Simulasi", render: null },
        "kamus": { title: "Hafalan Kotoba", render: null }
    };

    var viewRoot = null;
    var currentRoute = null;

    function normalizeRoute(hash) {
        var route = (hash || "").replace(/^#\/?/, "");
        return ROUTES[route] ? route : "home";
    }

    function render(route, skipTransition) {
        var entry = ROUTES[route];
        if (!entry || !entry.render) return;

        currentRoute = route;
        window.__currentRoute = route;
        document.title = entry.title + " - Nihongo Partner";

        function paint() {
            viewRoot.innerHTML = "";
            entry.render(viewRoot);
            viewRoot.classList.remove("view-fade-out");
            viewRoot.classList.add("view-fade-in");

            if (window.AppBottomNav) window.AppBottomNav.refresh(route);
            window.scrollTo(0, 0);
        }

        if (skipTransition || !viewRoot.firstChild) {
            paint();
            return;
        }

        viewRoot.classList.add("view-fade-out");
        setTimeout(paint, 120);
    }

    function navigate(route) {
        route = normalizeRoute(route);
        if (route === currentRoute) return;
        window.location.hash = route;
    }

    function onHashChange() {
        render(normalizeRoute(window.location.hash));
    }

    function registerView(route, renderFn) {
        if (ROUTES[route]) ROUTES[route].render = renderFn;
    }

    function init() {
        viewRoot = document.getElementById("view-root");
        if (!viewRoot) return;

        window.addEventListener("hashchange", onHashChange);
        render(normalizeRoute(window.location.hash), true);
    }

    window.AppRouter = {
        registerView: registerView,
        navigate: navigate,
        init: init,
        current: function () { return currentRoute; }
    };
})();