// component.js — Kumpulan komponen UI HTML untuk setiap halaman

const Component = {
  destinationCard(d) {
    return `
      <article class="card">
        <img class="card-img" src="${d.image}" alt="${d.name}" loading="lazy" />
        <div class="card-body">
          <div class="card-meta">
            <span class="tag">${d.category}</span>
            <span>★ ${d.rating} · ${d.duration}</span>
          </div>
          <h3 class="card-title">${d.name}</h3>
          <p class="card-desc">${d.location} — ${d.description}</p>
          <div class="card-footer">
            <div class="price">${State.formatRupiah(d.price)} <small>/ orang</small></div>
            <a href="#/destinasi/${d.id}" class="btn btn-primary btn-sm">Detail & Pesan</a>
          </div>
        </div>
      </article>
    `;
  },

  homeView() {
    const featured = State.destinations.slice(0, 3);
    return `
      <section class="container">
        <div class="hero">
          <h1>Temukan & Pesan Destinasi Impian di Seluruh Nusantara</h1>
          <p>
            JelajahNusa memudahkan Anda melihat informasi wisata lengkap dan memesan tiket
            secara instan tanpa ribet.
          </p>
          <div class="hero-actions">
            <a href="#/destinasi" class="btn btn-accent">Jelajahi Destinasi</a>
            <a href="#/pesanan" class="btn btn-outline">Cek Pesanan Saya</a>
          </div>
        </div>

        <div class="section-header">
          <h2>Destinasi Populer</h2>
          <a href="#/destinasi" class="btn btn-outline btn-sm">Lihat Semua (${State.destinations.length})</a>
        </div>

        <div class="grid">
          ${featured.map((d) => this.destinationCard(d)).join("")}
        </div>
      </section>
    `;
  },

  destinationsView() {
    const categories = ["Semua", "Pantai", "Gunung", "Budaya", "Bahari"];
    const filtered = State.getFilteredDestinations();

    return `
      <section class="container">
        <div class="section-header">
          <h2>Semua Destinasi Wisata</h2>
          <span style="color: var(--muted); font-size: 0.9rem;">
            Menampilkan ${filtered.length} destinasi
          </span>
        </div>

        <div class="filter-bar">
          <input
            type="text"
            id="search-input"
            class="search-input"
            placeholder="Cari destinasi atau lokasi (misal: Bali, Bromo)..."
            value="${State.searchQuery}"
          />
          <div class="category-pills">
            ${categories
              .map(
                (cat) => `
              <button
                type="button"
                class="pill ${State.selectedCategory === cat ? "active" : ""}"
                data-category="${cat}"
              >
                ${cat}
              </button>
            `,
              )
              .join("")}
          </div>
        </div>

        <div id="destination-grid" class="grid">
          ${
            filtered.length
              ? filtered.map((d) => this.destinationCard(d)).join("")
              : `<div class="empty-state" style="grid-column: 1 / -1;">
                  <p class="mb-0">Tidak ada destinasi yang sesuai dengan pencarian Anda.</p>
                </div>`
          }
        </div>
      </section>
    `;
  },

  detailView(dest) {
    if (!dest) {
      return `
        <section class="container">
          <div class="empty-state">
            <h2>Destinasi tidak ditemukan</h2>
            <p class="my-3">Silakan kembali ke halaman daftar destinasi.</p>
            <a href="#/destinasi" class="btn btn-primary">Kembali</a>
          </div>
        </section>
      `;
    }

    const today = new Date().toISOString().split("T")[0];

    return `
      <section class="container">
        <div class="mb-3">
          <a href="#/destinasi" class="btn btn-outline btn-sm">← Kembali ke Destinasi</a>
        </div>

        <div class="detail-layout">
          <div class="detail-card">
            <img class="detail-img" src="${dest.image}" alt="${dest.name}" />
            <div class="card-meta mb-2">
              <span class="tag">${dest.category}</span>
              <span>★ ${dest.rating} · ${dest.duration}</span>
            </div>
            <h1 class="h3 fw-bold mb-1">${dest.name}</h1>
            <p class="fw-semibold mb-3" style="color: var(--muted);">
              Lokasi: ${dest.location}
            </p>
            <p>${dest.description}</p>

            <h3 class="h6 fw-bold mt-4">Fasilitas Termasuk</h3>
            <div class="detail-facilities">
              ${dest.facilities.map((f) => `<span class="tag">✓ ${f}</span>`).join("")}
            </div>
          </div>

          <div class="booking-card">
            <h2 class="h5 fw-bold mb-1">Formulir Pemesanan</h2>
            <p class="small mb-3" style="color: var(--muted);">
              Harga: <strong>${State.formatRupiah(dest.price)}</strong> / orang
            </p>

            <form id="booking-form" class="needs-validation" novalidate>
              <div class="mb-3">
                <label for="customer-name" class="form-label fw-semibold small">Nama Lengkap</label>
                <input type="text" id="customer-name" class="form-control" required placeholder="Contoh: Budi Santoso" />
                <div class="invalid-feedback">Nama lengkap wajib diisi.</div>
              </div>

              <div class="mb-3">
                <label for="customer-email" class="form-label fw-semibold small">Email / WhatsApp</label>
                <input type="text" id="customer-email" class="form-control" required placeholder="budi@email.com / 0812..." />
                <div class="invalid-feedback">Email atau nomor WhatsApp wajib diisi.</div>
              </div>

              <div class="mb-3">
                <label for="travel-date" class="form-label fw-semibold small">Tanggal Keberangkatan</label>
                <input type="date" id="travel-date" class="form-control" required min="${today}" value="${today}" />
                <div class="invalid-feedback">Pilih tanggal keberangkatan yang valid.</div>
              </div>

              <div class="mb-3">
                <label for="guest-count" class="form-label fw-semibold small">Jumlah Peserta</label>
                <input type="number" id="guest-count" class="form-control" required min="1" max="20" value="1" />
                <div class="invalid-feedback">Jumlah peserta minimal 1 dan maksimal 20 orang.</div>
              </div>

              <div class="total-box">
                <span>Total Pembayaran</span>
                <strong id="total-price">${State.formatRupiah(dest.price)}</strong>
              </div>

              <button type="submit" class="btn btn-primary w-100">
                Konfirmasi Pemesanan
              </button>
            </form>
          </div>
        </div>
      </section>
    `;
  },

  bookingsView() {
    if (!State.bookings.length) {
      return `
        <section class="container">
          <div class="section-header">
            <h2>Pesanan Saya</h2>
          </div>
          <div class="empty-state">
            <h3 class="h5 fw-bold">Belum ada pesanan wisata</h3>
            <p class="my-2">Pilih destinasi favorit Anda dan mulai petualangan sekarang.</p>
            <a href="#/destinasi" class="btn btn-primary mt-2">Cari Destinasi</a>
          </div>
        </section>
      `;
    }

    return `
      <section class="container">
        <div class="section-header">
          <h2>Pesanan Saya (${State.bookings.length})</h2>
          <a href="#/destinasi" class="btn btn-outline btn-sm">+ Pesan Lagi</a>
        </div>

        <div id="booking-list">
          ${State.bookings
            .map(
              (b) => `
            <div class="booking-item">
              <div class="booking-info">
                <span class="status-badge ${
                  b.status === "confirmed"
                    ? "status-confirmed"
                    : "status-cancelled"
                }">
                  ${b.status === "confirmed" ? "Terkonfirmasi" : "Dibatalkan"}
                </span>
                <h3>${b.destinationName} — <code>${b.code}</code></h3>
                <div class="booking-meta">
                  Pemesan: <strong>${b.customerName}</strong> (${b.customerContact})<br />
                  Tanggal: ${b.travelDate} · Peserta: ${b.guests} orang · Total: <strong>${State.formatRupiah(b.totalPrice)}</strong>
                </div>
              </div>
              <div class="booking-actions">
                ${
                  b.status === "confirmed"
                    ? `<button class="btn btn-outline btn-sm" data-cancel="${b.id}">Batalkan</button>`
                    : ""
                }
                <button class="btn btn-danger btn-sm" data-delete="${b.id}">Hapus</button>
              </div>
            </div>
          `,
            )
            .join("")}
        </div>
      </section>
    `;
  },
};
