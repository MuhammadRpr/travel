/**
 * DATA PAKET TRAVEL UNGGULAN
 * Pemilik bisnis dapat mengubah, menambah, atau menghapus paket travel di sini.
 * Cukup ikuti struktur objek yang ada.
 */

const travelPackages = [
  {
    id: 1,
    title: "Sailing Trip Labuan Bajo",
    duration: "3 Hari 2 Malam (Live On Board)",
    price: "Rp 3.850.000",
    originalPrice: "Rp 4.500.000",
    discountBadge: "Hemat 14%",
    image: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=800&q=80",
    features: [
      "Menginap di Kapal Phinisi AC",
      "Makan 9x (Menu Khas & Barat)",
      "Tiket Masuk Taman Nasional Komodo",
      "Dokumentasi Drone, DSLR & Go-Pro",
      "Snorkeling Gear & Life Jacket",
      "Local Guide Berpengalaman"
    ],
    badge: "Terpopuler",
    tagline: "Jelajahi pulau eksotis & bertemu Komodo langsung!"
  },
  {
    id: 2,
    title: "Bali Premium Vacation",
    duration: "4 Hari 3 Malam",
    price: "Rp 2.999.000",
    originalPrice: "Rp 3.600.000",
    discountBadge: "Hemat 16%",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    features: [
      "Hotel Bintang 4 di Seminyak",
      "Private Transport & Driver Solo",
      "Tiket Nusa Penida Day Trip",
      "Makan Siang & Malam di Resto Hits",
      "Tiket Masuk Pura & Pantai Uluwatu",
      "Free Welcome Drink & Souvenir"
    ],
    badge: "Terlaris",
    tagline: "Liburan mewah tanpa ribet dengan layanan privat."
  },
  {
    id: 3,
    title: "Explore Nusa Penida Day Trip",
    duration: "Full Day Trip",
    price: "Rp 750.000",
    originalPrice: "Rp 950.000",
    discountBadge: "Hemat 21%",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80",
    features: [
      "Tiket Fastboat PP (Sanur - Penida)",
      "Private Car (Avanza/APV) & Driver",
      "Tiket Masuk Spot Wisata Barat/Timur",
      "Makan Siang di Restoran Lokal",
      "Driver merangkap Fotografer",
      "Asuransi Perjalanan Laut"
    ],
    badge: "Best Value",
    tagline: "Trip singkat ke spot terindah Nusa Penida."
  },
  {
    id: 4,
    title: "Yogyakarta Cultural Trip",
    duration: "3 Hari 2 Malam",
    price: "Rp 1.890.000",
    originalPrice: "Rp 2.200.000",
    discountBadge: "Hemat 14%",
    image: "https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=800&q=80",
    features: [
      "Hotel Dekat Malioboro (Bintang 3)",
      "Mobil, BBM, & Driver Pariwisata",
      "Tiket Candi Borobudur (Struktur)",
      "Jeep Tour Lava Merapi Wisata",
      "Kuliner Khas Jogja (Gudeg & Kopi Klotok)",
      "Air Mineral Selama Perjalanan"
    ],
    badge: "Promo",
    tagline: "Nikmati keindahan budaya dan petualangan alam Jogja."
  }
];

// Data Galeri Perjalanan
const galleryItems = [
  {
    title: "Padar Island, Labuan Bajo",
    category: "Pantai & Bukit",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Kelingking Beach, Nusa Penida",
    category: "Destinasi Ikonik",
    image: "https://images.unsplash.com/photo-1501179691627-eeaa65ea017c?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Borobudur Temple, Magelang",
    category: "Sejarah & Budaya",
    image: "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Jeep Merapi, Yogyakarta",
    category: "Petualangan",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Nusa Penida Snorkeling",
    category: "Aktivitas Air",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Bromo Sunrise, Jawa Timur",
    category: "Gunung & Alam",
    image: "https://images.unsplash.com/photo-1626125381831-28565780d603?auto=format&fit=crop&w=600&q=80"
  }
];

// Data Testimonial Customer
const testimonialItems = [
  {
    name: "Rian Saputra",
    location: "Jakarta",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    comment: "Sangat puas dengan trip Labuan Bajo kemarin! Kapalnya bersih, krunya ramah banget, dan makanannya selalu enak. Paling top pas diajak ke Pulau Padar pagi-pagi sekali buat ngejar sunrise. Highly recommended!"
  },
  {
    name: "Citra Amelia",
    location: "Bandung",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    comment: "Liburan privat ke Bali sama keluarga jadi tenang banget. Driver sekaligus guide kami sangat sabar nungguin anak-anak dan tahu jalan alternatif pas lagi macet. Mobilnya wangi dan bersih terus setiap pagi."
  },
  {
    name: "Dwi Nugroho",
    location: "Surabaya",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    comment: "Ambil paket One Day Trip Nusa Penida pas weekend kemarin. Fastboat on time, mobil di sana bersih, drivernya jago fotoin jadi kami dapat banyak stok foto estetik buat di Instagram. Telepon langsung deal cepat!"
  }
];

// Konfigurasi Umum Landing Page (Nomor Telepon & Kontak)
const travelConfig = {
  phoneNumber: "081234567890", // Ganti dengan nomor telepon utama bisnis travel Anda
  phoneNumberFormatted: "0812-3456-7890",
  address: "Ruko Grand Niaga Blok A-12, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12160",
  workingHours: "Senin - Minggu: 08:00 - 21:00 WIB",
  email: "info@travelindo.com",
  socialMedia: {
    instagram: "https://instagram.com/travelindo",
    facebook: "https://facebook.com/travelindo",
    tiktok: "https://tiktok.com/@travelindo"
  }
};
