import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Building2 } from 'lucide-react'

const dusunData = [
  {
    id: "karanglo-1",
    nama: "Dusun Karanglo 1",
    jumlahUMKM: 17,
    fasilitas: ["Musola", "Balai Desa", "Lapangan Volly", "Posyandu"],
    potensi: "Industri Makanan dan Kerajinan Beragam",
    deskripsi: "Dusun dengan industri makanan tradisional, kerajinan, dan berbagai usaha rumahan yang berkembang pesat",
  },
  {
    id: "karanglo-2",
    nama: "Dusun Karanglo 2",
    jumlahUMKM: 15,
    fasilitas: ["Musola", "TPQ", "Lapangan Volly", "Lapangan Bola", "Sekolah Dasar"],
    potensi: "Kuliner Tradisional dan Peternakan",
    deskripsi: "Dusun dengan beragam usaha kuliner tradisional, peternakan sapi, dan warung kebutuhan sehari-hari",
  },
  {
    id: "kemiri",
    nama: "Dusun Kemiri",
    jumlahUMKM: 11,
    fasilitas: ["Musola", "TPQ", "Lapangan Volly", "Lapangan Bola", "Taman Kanak-Kanak"],
    potensi: "Industri Makanan dan Jasa Keuangan",
    deskripsi: "Dusun dengan industri tahu-tempe yang kuat, kuliner tradisional, dan layanan keuangan modern",
  },
  {
    id: "sanggrahan",
    nama: "Dusun Sanggrahan",
    jumlahUMKM: 4,
    fasilitas: ["Musola", "TPQ", "Gereja", "Lapangan Volly"],
    potensi: "Industri Makanan dan Kerajinan",
    deskripsi: "Dusun dengan industri potil dan makanan tradisional yang berkembang",
  },
  {
    id: "gumuk",
    nama: "Dusun Gumuk",
    jumlahUMKM: 3,
    fasilitas: ["Musola", "TPQ", "Lapangan Volly"],
    potensi: "Kerajinan Tangan dan Industri Makanan",
    deskripsi:
      "Dusun dengan berbagai kerajinan tangan, industri makanan tradisional, dan usaha rumahan yang berkembang",
  },
  {
    id: "glagah",
    nama: "Dusun Glagah",
    jumlahUMKM: 10,
    fasilitas: ["Musola", "TPQ", "Lapangan Volly"],
    potensi: "Pusat Administrasi dan Perdagangan",
    deskripsi: "Pusat pemerintahan desa dengan beragam usaha dari warung, kerajinan, hingga jasa teknologi",
  },
  {
    id: "kali-tengah",
    nama: "Dusun Kali Tengah",
    jumlahUMKM: 3,
    fasilitas: ["Musola", "TPQ", "Lapangan Volly"],
    potensi: "industri makanan",
    deskripsi: "",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Fullscreen Background */}
      <section className="relative h-screen flex items-center justify-center">
        <Image
          src="/bdesa.jpg?height=1080&width=1920"
          alt="Pemandangan Desa Glagahombo"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 drop-shadow-lg">Desa Glagahombo</h1>
          <p className="text-xl md:text-2xl font-medium drop-shadow-md">
            "Guyub Rukun Membangun Desa, Maju Bersama UMKM Berkelanjutan"
          </p>
        </div>
      </section>

      {/* Dusun Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-green-50 to-blue-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Dusun di Desa Glagahombo</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Jelajahi 7 dusun dengan keunikan dan potensi UMKM yang beragam di setiap wilayah
            </p>
          </div>

          {/* Summary Stats - MOVED HERE */}
          <div className="mb-16 bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Statistik UMKM Desa Glagahombo</h3>
              <p className="text-gray-600">Ringkasan data UMKM di seluruh dusun</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {dusunData.reduce((total, dusun) => total + dusun.jumlahUMKM, 0)}
                </div>
                <p className="text-gray-600">Total UMKM</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">7</div>
                <p className="text-gray-600">Dusun</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {dusunData.reduce((total, dusun) => total + dusun.fasilitas.length, 0)}
                </div>
                <p className="text-gray-600">Fasilitas Umum</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {dusunData.map((dusun) => (
              <Link key={dusun.id} href={`/dusun/${dusun.id}`}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer border-2 hover:border-green-400">
                  <CardContent className="p-6">
                    <div className="text-center mb-4">
                      <MapPin className="w-12 h-12 text-green-600 mx-auto mb-3" />
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{dusun.nama}</h3>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-center gap-2 text-blue-600">
                        <Building2 className="w-4 h-4" />
                        <span className="font-semibold">{dusun.jumlahUMKM} UMKM</span>
                      </div>

                      <div className="text-center">
                        <p className="text-sm text-gray-600 font-medium mb-2">Potensi Utama:</p>
                        <p className="text-sm text-green-700 font-semibold">{dusun.potensi}</p>
                      </div>

                      <div className="text-center">
                        <p className="text-xs text-gray-500 leading-relaxed">{dusun.deskripsi}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Info Desa */}
            <div>
              <h3 className="text-xl font-bold mb-4">Desa Glagahombo</h3>
              <p className="text-gray-300 mb-4">"Guyub Rukun Membangun Desa, Maju Bersama UMKM Berkelanjutan"</p>
              <p className="text-gray-400 text-sm">Mendukung Pertumbuhan UMKM Lokal di 7 Dusun</p>
            </div>

            {/* KKN Info */}
            <div>
              <h3 className="text-xl font-bold mb-4">KKN Tematik UNIMMA</h3>
              <p className="text-gray-300 mb-2">@kkntematikunimma</p>
              <p className="text-gray-400 text-sm">
                Program Kuliah Kerja Nyata Tematik
                <br />
                Universitas Muhammadiyah Magelang
              </p>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-xl font-bold mb-4">Ikuti Kami</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/kknglagahombo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-pink-600 hover:bg-pink-700 p-3 rounded-full transition-colors duration-300"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="https://www.tiktok.com/@kknglagahombo?lang=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black hover:bg-gray-900 p-3 rounded-full transition-colors duration-300"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm">© 2025 Desa Glagahombo. Dikembangkan oleh KKN Tematik UNIMMA kelompok 18.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
