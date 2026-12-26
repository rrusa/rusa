// router.js — Navigasi hash-based tanpa reload halaman

const Router = {
  routes: {},

  register(path, handler) {
    this.routes[path] = handler;
  },

  navigate(hash) {
    window.location.hash = hash;
  },

  getCurrentRoute() {
    const raw = window.location.hash.replace(/^#/, "") || "/";
    if (raw.startsWith("/destinasi/")) {
      const id = raw.split("/")[2];
      return { path: "/destinasi/:id", params: { id } };
    }
    return { path: raw, params: {} };
  },

  resolve() {
    const { path, params } = this.getCurrentRoute();
    const handler = this.routes[path] || this.routes["/"];
    if (handler) {
      handler(params);
    }
    this.updateActiveNav(path);
    this.closeMobileNav();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  updateActiveNav(path) {
    document.querySelectorAll(".nav-links a").forEach((link) => {
      const target = link.getAttribute("data-route");
      const isActive =
        target === path ||
        (target === "/destinasi" && path === "/destinasi/:id");
      link.classList.toggle("active", isActive);
    });
  },

  closeMobileNav() {
    const navCollapse = document.getElementById("mainNavbar");
    if (
      navCollapse &&
      navCollapse.classList.contains("show") &&
      window.bootstrap
    ) {
      const instance = bootstrap.Collapse.getInstance(navCollapse);
      if (instance) instance.hide();
    }
  },

  start() {
    window.addEventListener("hashchange", () => this.resolve());
    this.resolve();
  },
};
