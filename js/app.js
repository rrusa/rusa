// app.js — Pengendali utama aplikasi (Bootstrap Toast, Modal konfirmasi, validasi form)

const App = {
  root: null,
  confirmModal: null,
  pendingAction: null,

  init() {
    this.root = document.getElementById("app");
    State.init();
    this.updateBadge();

    const modalEl = document.getElementById("confirmModal");
    if (modalEl && window.bootstrap) {
      this.confirmModal = new bootstrap.Modal(modalEl);
      document
        .getElementById("confirmModalBtn")
        .addEventListener("click", () => {
          if (typeof this.pendingAction === "function") {
            this.pendingAction();
          }
          this.pendingAction = null;
          this.confirmModal.hide();
        });
    }

    Router.register("/", () => this.renderHome());
    Router.register("/destinasi", () => this.renderDestinations());
    Router.register("/destinasi/:id", (params) => this.renderDetail(params.id));
    Router.register("/pesanan", () => this.renderBookings());

    Router.start();
  },

  updateBadge() {
    const badge = document.getElementById("booking-badge");
    const activeCount = State.bookings.filter(
      (b) => b.status === "confirmed",
    ).length;
    badge.textContent = activeCount;
    badge.classList.toggle("hidden", activeCount === 0);
  },

  openConfirmModal({
    title,
    message,
    confirmText = "Ya, Lanjutkan",
    onConfirm,
  }) {
    if (!this.confirmModal) {
      if (window.confirm(message)) onConfirm();
      return;
    }
    document.getElementById("confirmModalLabel").textContent = title;
    document.getElementById("confirmModalBody").textContent = message;
    document.getElementById("confirmModalBtn").textContent = confirmText;
    this.pendingAction = onConfirm;
    this.confirmModal.show();
  },

  showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    const bgClass = type === "success" ? "text-bg-success" : "text-bg-danger";

    const el = document.createElement("div");
    el.className = `toast align-items-center ${bgClass} border-0`;
    el.setAttribute("role", "alert");
    el.setAttribute("aria-live", "assertive");
    el.setAttribute("aria-atomic", "true");
    el.innerHTML = `
      <div class="d-flex">
        <div class="toast-body">${message}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Tutup"></button>
      </div>
    `;
    container.appendChild(el);

    if (window.bootstrap) {
      const toast = new bootstrap.Toast(el, { delay: 3200 });
      toast.show();
      el.addEventListener("hidden.bs.toast", () => el.remove());
    } else {
      el.classList.add("show");
      setTimeout(() => el.remove(), 3000);
    }
  },

  renderHome() {
    this.root.innerHTML = Component.homeView();
  },

  renderDestinations() {
    this.root.innerHTML = Component.destinationsView();

    const searchInput = document.getElementById("search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        State.searchQuery = e.target.value;
        this.renderDestinations();
        const refocused = document.getElementById("search-input");
        if (refocused) {
          refocused.focus();
          refocused.setSelectionRange(
            refocused.value.length,
            refocused.value.length,
          );
        }
      });
    }

    document.querySelectorAll("[data-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        State.selectedCategory = btn.getAttribute("data-category");
        this.renderDestinations();
      });
    });
  },

  renderDetail(id) {
    const dest = State.getDestinationById(id);
    this.root.innerHTML = Component.detailView(dest);
    if (!dest) return;

    const guestInput = document.getElementById("guest-count");
    const totalEl = document.getElementById("total-price");
    const form = document.getElementById("booking-form");

    const updateTotal = () => {
      const count = Math.max(1, Number(guestInput.value) || 1);
      totalEl.textContent = State.formatRupiah(count * dest.price);
    };

    guestInput.addEventListener("input", updateTotal);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        this.showToast(
          "Mohon periksa kembali data pemesanan yang belum lengkap.",
          "error",
        );
        return;
      }

      const customerName = document
        .getElementById("customer-name")
        .value.trim();
      const customerContact = document
        .getElementById("customer-email")
        .value.trim();
      const travelDate = document.getElementById("travel-date").value;
      const guests = Math.max(1, Number(guestInput.value) || 1);

      const booking = State.addBooking({
        destinationId: dest.id,
        destinationName: dest.name,
        customerName,
        customerContact,
        travelDate,
        guests,
        totalPrice: guests * dest.price,
      });

      this.updateBadge();
      this.showToast(`Pemesanan berhasil! Kode: ${booking.code}`, "success");
      Router.navigate("#/pesanan");
    });
  },

  renderBookings() {
    this.root.innerHTML = Component.bookingsView();

    document.querySelectorAll("[data-cancel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-cancel");
        this.openConfirmModal({
          title: "Batalkan Pesanan?",
          message:
            "Status pesanan akan diubah menjadi Dibatalkan. Anda dapat menghapus riwayatnya kapan saja.",
          confirmText: "Ya, Batalkan",
          onConfirm: () => {
            State.cancelBooking(id);
            this.updateBadge();
            this.showToast("Pesanan telah dibatalkan.", "error");
            this.renderBookings();
          },
        });
      });
    });

    document.querySelectorAll("[data-delete]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-delete");
        this.openConfirmModal({
          title: "Hapus Riwayat Pesanan?",
          message: "Data pesanan ini akan dihapus permanen dari browser Anda.",
          confirmText: "Ya, Hapus",
          onConfirm: () => {
            State.deleteBooking(id);
            this.updateBadge();
            this.showToast("Riwayat pesanan dihapus.", "success");
            this.renderBookings();
          },
        });
      });
    });
  },
};

document.addEventListener("DOMContentLoaded", () => App.init());
