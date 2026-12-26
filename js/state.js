// state.js — Manajemen data destinasi, filter, dan riwayat pemesanan (localStorage)

const STORAGE_KEY = "jelajahnusa_bookings_v1";

const DESTINATIONS = [
  {
    id: 1,
    name: "Raja Ampat",
    location: "Papua Barat Daya",
    category: "Bahari",
    price: 3850000,
    rating: 4.9,
    duration: "4 Hari 3 Malam",
    image: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=900&q=80",
    description: "Surga bawah laut dunia dengan gugusan pulau karst Wayag dan Piaynemo yang memukau serta keanekaragaman hayati laut terbaik.",
    facilities: ["Kapal Speedboat", "Peralatan Snorkeling", "Penginapan Tepi Laut", "Pemandu Lokal", "Makan 3x Sehari"]
  },
  {
    id: 2,
    name: "Ubud Bali",
    location: "Gianyar, Bali",
    category: "Budaya",
    price: 1250000,
    rating: 4.8,
    duration: "3 Hari 2 Malam",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80",
    description: "Nikmati ketenangan sawah terasering Tegallalang, tradisi seni khas Bali, hutan kera, dan wisata kuliner autentik.",
    facilities: ["Transportasi AC", "Tiket Objek Wisata", "Sarapan Harian", "Pemandu Wisata"]
  },
  {
    id: 3,
    name: "Gunung Bromo",
    location: "Probolinggo, Jawa Timur",
    category: "Gunung",
    price: 850000,
    rating: 4.8,
    duration: "2 Hari 1 Malam",
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=900&q=80",
    description: "Saksikan matahari terbit legendaris dari Penanjakan, petualangan jeep 4x4 di lautan pasir, dan kawah Bromo.",
    facilities: ["Jeep 4x4", "Tiket Taman Nasional", "Homestay", "Sarapan", "Dokumentasi"]
  },
  {
    id: 4,
    name: "Labuan Bajo",
    location: "Nusa Tenggara Timur",
    category: "Bahari",
    price: 2950000,
    rating: 4.9,
    duration: "3 Hari 2 Malam",
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=900&q=80",
    description: "Jelajahi Pulau Padar, Pantai Pink, dan bertemu langsung dengan satwa langka Komodo di habitat aslinya.",
    facilities: ["Kapal Phinisi", "Kabin AC", "Peralatan Snorkeling", "Ranger Komodo", "Makan Lengkap"]
  },
  {
    id: 5,
    name: "Yogyakarta Heritage",
    location: "DI Yogyakarta",
    category: "Budaya",
    price: 750000,
    rating: 4.7,
    duration: "2 Hari 1 Malam",
    image: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=900&q=80",
    description: "Kunjungi kemegahan Candi Prambanan, Keraton Yogyakarta, Taman Sari, hingga suasana malam Malioboro.",
    facilities: ["Hotel Bintang 3", "Mobil & Driver", "Tiket Candi", "Air Mineral"]
  },
  {
    id: 6,
    name: "Nusa Penida",
    location: "Klungkung, Bali",
    category: "Pantai",
    price: 680000,
    rating: 4.8,
    duration: "1 Hari (Full Day)",
    image: "https://images.unsplash.com/photo-1573790387438-4da905039392?auto=format&fit=crop&w=900&q=80",
    description: "Eksplorasi tebing ikonik Kelingking Beach, Angel's Billabong, Broken Beach, dan Crystal Bay dalam satu hari.",
    facilities: ["Fast Boat PP", "Transportasi Pulau", "Makan Siang", "Tiket Masuk"]
  }
];

const State = {
  destinations: DESTINATIONS,
  searchQuery: "",
  selectedCategory: "Semua",
  bookings: [],

  init() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      this.bookings = saved ? JSON.parse(saved) : [];
    } catch (e) {
      this.bookings = [];
    }
  },

  saveBookings() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.bookings));
  },

  getDestinationById(id) {
    return this.destinations.find((d) => d.id === Number(id));
  },

  getFilteredDestinations() {
    return this.destinations.filter((d) => {
      const matchCategory =
        this.selectedCategory === "Semua" || d.category === this.selectedCategory;
      const q = this.searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  },

  addBooking(payload) {
    const code = "JN-2026-" + Math.floor(1000 + Math.random() * 9000);
    const newBooking = {
      id: Date.now(),
      code,
      ...payload,
      status: "confirmed",
      createdAt: new Date().toLocaleDateString("id-ID")
    };
    this.bookings.unshift(newBooking);
    this.saveBookings();
    return newBooking;
  },

  cancelBooking(id) {
    const item = this.bookings.find((b) => b.id === Number(id));
    if (item) {
      item.status = "cancelled";
      this.saveBookings();
    }
  },

  deleteBooking(id) {
    this.bookings = this.bookings.filter((b) => b.id !== Number(id));
    this.saveBookings();
  },

  formatRupiah(num) {
    return "Rp " + Number(num).toLocaleString("id-ID");
  }
};
