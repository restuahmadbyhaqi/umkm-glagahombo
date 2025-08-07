import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Building2, Users, Zap, Home, Heart, Church, GraduationCap, Hospital, MapPin, ShoppingCart, Recycle, BookOpen, TreePine, VibrateIcon as Volleyball, ClubIcon as Football } from 'lucide-react'
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import UMKMCard from "@/components/umkm-card"

const getFacilityIcon = (facility: string) => {
  const facilityLower = facility.toLowerCase()

  if (facilityLower.includes("balai") || facilityLower.includes("kantor"))
    return <Home className="w-4 h-4 text-blue-600" />
  if (facilityLower.includes("posyandu")) return <Heart className="w-4 h-4 text-red-600" />
  if (facilityLower.includes("musola") || facilityLower.includes("mushola"))
    return <Church className="w-4 h-4 text-emeralSd-600" />
  if (facilityLower.includes("gereja"))
    return <Church className="w-4 h-4 text-blue-700" />
  if (facilityLower.includes("sekolah") || facilityLower.includes("tpq"))
    return <GraduationCap className="w-4 h-4 text-purple-600" />
  if (facilityLower.includes("puskesmas")) return <Hospital className="w-4 h-4 text-red-600" />
  if (facilityLower.includes("lapangan volly") || facilityLower.includes("lapangan voli"))
    return <Volleyball className="w-4 h-4 text-orange-600" />
  if (facilityLower.includes("lapangan bola") || facilityLower.includes("lapangan sepak bola"))
    return <Football className="w-4 h-4 text-green-600" />
  if (facilityLower.includes("lapangan") || facilityLower.includes("jembatan"))
    return <MapPin className="w-4 h-4 text-orange-600" />
  if (facilityLower.includes("pasar")) return <ShoppingCart className="w-4 h-4 text-yellow-600" />
  if (facilityLower.includes("bank sampah")) return <Recycle className="w-4 h-4 text-green-600" />
  if (facilityLower.includes("gedung")) return <Building2 className="w-4 h-4 text-gray-600" />
  if (facilityLower.includes("perpustakaan")) return <BookOpen className="w-4 h-4 text-indigo-600" />
  if (facilityLower.includes("taman")) return <TreePine className="w-4 h-4 text-green-600" />

  return <Building2 className="w-4 h-4 text-gray-600" />
}

const dusunData = {
  "karanglo-1": {
    nama: "Dusun Karanglo 1",
    jumlahUMKM: 17,
    fasilitas: ["Musola", "Balai Desa", "Lapangan Volly", "Posyandu"],
    potensi: "Industri Makanan dan Kerajinan Beragam",
    deskripsi: "Dusun dengan industri makanan tradisional, kerajinan, dan berbagai usaha rumahan yang berkembang pesat",
    umkm: [
      {
        id: "umkm-k1-1",
        nama: "Produksi Tempe Bu Kasinem",
        kategori: "Kuliner",
        pemilik: "Bu Kasinem",
        kontak: "+6282005814415",
        alamat: "Karanglo 1 RT 02 RW 01",
        produk: ["Tempe Segar", "Tempe Goreng", "Keripik Tempe"],
        deskripsi: "Produsen tempe segar dengan kualitas terbaik sejak 2022",
        harga: "-",
        jamOperasional: "05:00 - 17:00 WIB",
        tahunBerdiri: "2022",
        gambar: "/placeholder.svg?height=200&width=300",
        galeri: [
          "/placeholder.svg?height=400&width=600",
          "/placeholder.svg?height=400&width=600",
          "/placeholder.svg?height=400&width=600"
        ]
      },
      {
        id: "umkm-k1-2",
        nama: "Toko Pakan Anugrah",
        kategori: "Retail",
        pemilik: "Mba Rifka",
        kontak: "+6285786603837",
        alamat: "Karanglo 1 RT 02 RW 01",
        produk: ["Pakan Ternak", "Vitamin Hewan", "Obat Ternak", "Peralatan Kandang"],
        deskripsi: "Toko pakan ternak lengkap dengan kualitas terjamin sejak 2020",
        harga: "-",
        jamOperasional: "07:00 - 18:00 WIB",
        tahunBerdiri: "2020",
      },
      {
        id: "umkm-k1-3",
        nama: "Makanan Basah & Snack Sri Wahyuni",
        kategori: "Kuliner",
        pemilik: "Ibu Sri Wahyuni",
        kontak: "+628532622858",
        alamat: "Karanglo 1 RT 02 RW 01",
        produk: ["Kue Basah", "Snack", "Jajanan Pasar"],
        deskripsi: "Produsen makanan basah dan snack dengan berbagai varian sejak 2019",
        harga: "-",
        jamOperasional: "06:00 - 17:00 WIB",
        tahunBerdiri: "2019",
      },
      {
        id: "umkm-k1-4",
        nama: "Tina Rumah Jahit",
        kategori: "Jasa",
        pemilik: "Ibu Ristina",
        kontak: "+6285642091790",
        alamat: "Karanglo 1 RT 02 RW 01",
        produk: ["Seragam Sekolah", "Seragam Kantor", "Jahit Pakaian", "Alterasi"],
        deskripsi: "Spesialis jahit seragam dengan kualitas rapi sejak 2002",
        harga: "-",
        jamOperasional: "08:00 - 17:00 WIB",
        tahunBerdiri: "2002",
      },
      {
        id: "umkm-k1-5",
        nama: "Warung Kelontong & Mebel Pak Suryadi",
        kategori: "Retail",
        pemilik: "Pak Suryadi",
        kontak: "+6285868566314",
        alamat: "Karanglo 1 RT 02 RW 01",
        produk: ["Sembako", "Furniture", "Mebel Custom", "Kebutuhan Harian"],
        deskripsi: "Usaha kombinasi warung kelontong dan mebel, warung sejak 2000, mebel sejak 2017",
        harga: "-",
        jamOperasional: "06:00 - 21:00 WIB",
        tahunBerdiri: "2000 (warung), 2017 (mebel)",
      },
      {
        id: "umkm-k1-6",
        nama: "Produksi Tahu Bu Maryati",
        kategori: "Kuliner",
        pemilik: "Ibu Maryati",
        kontak: "+6285642370163",
        alamat: "Karanglo 1 RT 01 RW 01",
        produk: ["Tahu Segar", "Tahu Goreng", "Tahu Isi"],
        deskripsi: "Produsen tahu segar dengan kualitas terbaik sejak 2016",
        harga: "-",
        jamOperasional: "04:00 - 16:00 WIB",
        tahunBerdiri: "2016",
      },
      {
        id: "umkm-k1-7",
        nama: "Toko Bu Srivera",
        kategori: "Retail",
        pemilik: "Bu Srivera",
        kontak: "+6285724675628",
        alamat: "Karanglo 1 RT 01 RW 01",
        produk: ["Sembako", "Kebutuhan Harian", "Alat Tulis", "Minuman"],
        deskripsi: "Toko kelontong lengkap yang melayani kebutuhan masyarakat sejak 2005",
        harga: "-",
        jamOperasional: "06:00 - 22:00 WIB",
        tahunBerdiri: "2005",
      },
      {
        id: "umkm-k1-8",
        nama: "Makanan & Kerajinan Aluminium Barul",
        kategori: "Kerajinan",
        pemilik: "Muhammad Barul Mubarok & Ibu Sholikah",
        kontak: "+6282135602429",
        alamat: "Karanglo 1 RT 01 RW 01",
        produk: ["Makanan Basah", "Snack", "Kerajinan Aluminium", "Kaca"],
        deskripsi: "Usaha kombinasi makanan dan kerajinan aluminium kaca yang baru berkembang 2024",
        harga: "-",
        jamOperasional: "07:00 - 18:00 WIB",
        tahunBerdiri: "2024",
      },
      {
        id: "umkm-k1-9",
        nama: "Warung Kupat Tahu Mbah Suyati",
        kategori: "Kuliner",
        pemilik: "Ibu Suyati",
        kontak: "+6289666420971",
        alamat: "Karanglo 1 RT 01 RW 01",
        produk: ["Kupat Tahu", "Lontong", "Tahu Goreng", "Kerupuk"],
        deskripsi: "Warung kupat tahu legendaris dengan cita rasa khas sejak 2018",
        harga: "-",
        jamOperasional: "06:00 - 14:00 WIB",
        tahunBerdiri: "2018",
      },
      {
        id: "umkm-k1-10",
        nama: "Multi Usaha Bu Sriwahyuningsih",
        kategori: "Jasa",
        pemilik: "Ibu Sriwahyuningsih",
        kontak: "+6282003043497",
        alamat: "Karanglo 1 RT 04 RW 01",
        produk: ["Jahit Pakaian", "Tempe", "Bak Sampah"],
        deskripsi: "Usaha multi bidang: jahit (2020), tempe (2015), bak sampah (2024)",
        harga: "-",
        jamOperasional: "07:00 - 18:00 WIB",
        tahunBerdiri: "2015-2024",
      },
      {
        id: "umkm-k1-11",
        nama: "Pengolahan Kecambah Bu Iing",
        kategori: "Kuliner",
        pemilik: "Bu Iing Diani",
        kontak: "+6285877628166",
        alamat: "Karanglo 1 RT 01 RW 01",
        produk: ["Kecambah Segar", "Tauge", "Sayuran Organik"],
        deskripsi: "Spesialis pengolahan kecambah segar dengan kualitas terjaga sejak 2022",
        harga: "-",
        jamOperasional: "05:00 - 17:00 WIB",
        tahunBerdiri: "2022",
      },
      {
        id: "umkm-k1-12",
        nama: "Rumah Jahit Triana",
        kategori: "Jasa",
        pemilik: "Triana",
        kontak: "+628816519538",
        alamat: "Karanglo 1 RT 03 RW 01",
        produk: ["Jahit Pakaian", "Kebaya", "Dress", "Alterasi"],
        deskripsi: "Jasa jahit dengan desain modern dan kualitas rapi sejak 2019",
        harga: "-",
        jamOperasional: "08:00 - 17:00 WIB",
        tahunBerdiri: "2019",
      },
      {
        id: "umkm-k1-13",
        nama: "Kerajinan Bambu Pak Budiharto",
        kategori: "Kerajinan",
        pemilik: "Pak Budiharto",
        kontak: "-",
        alamat: "Karanglo 1 RT 04 RW 01",
        produk: ["Tempat Cabai Bambu", "Kerajinan Bambu", "Anyaman"],
        deskripsi: "Pengrajin bambu spesialis tempat cabai dan kerajinan bambu sejak 2024",
        harga: "-",
        jamOperasional: "08:00 - 16:00 WIB",
        tahunBerdiri: "2024",
      },
      {
        id: "umkm-k1-14",
        nama: "Makanan Basah Ratna",
        kategori: "Kuliner",
        pemilik: "Ratna Kemaladewi",
        kontak: "+6282006403680",
        alamat: "Karanglo 1 RT 04 RW 01",
        produk: ["Kue Basah", "Jajanan Pasar", "Klepon", "Onde-onde"],
        deskripsi: "Produsen makanan basah dengan cita rasa tradisional sejak 2021",
        harga: "-",
        jamOperasional: "05:00 - 16:00 WIB",
        tahunBerdiri: "2021",
      },
      {
        id: "umkm-k1-15",
        nama: "Catering Pramulasih",
        kategori: "Kuliner",
        pemilik: "Pramulasih",
        kontak: "+6281328128552",
        alamat: "Karanglo 1 RT 04 RW 01",
        produk: ["Catering Acara", "Nasi Box", "Snack Box", "Prasmanan"],
        deskripsi: "Jasa catering untuk berbagai acara dengan menu lengkap sejak 2015",
        harga: "-",
        jamOperasional: "24 Jam (by appointment)",
        tahunBerdiri: "2015",
      },
      {
        id: "umkm-k1-16",
        nama: "Olahan Getuk Suci",
        kategori: "Kuliner",
        pemilik: "Suci Wulandari",
        kontak: "-",
        alamat: "Karanglo 1 RT 04 RW 01",
        produk: ["Getuk", "Kue Tradisional", "Camilan Sehat"],
        deskripsi: "Produsen getuk dan olahan tradisional yang baru berkembang sejak 2024",
        harga: "-",
        jamOperasional: "07:00 - 17:00 WIB",
        tahunBerdiri: "2024",
      },
      {
        id: "umkm-k1-17",
        nama: "Makanan Basah Restinah",
        kategori: "Kuliner",
        pemilik: "Restinah",
        kontak: "+6285860141630",
        alamat: "Karanglo 1 RT 04 RW 01",
        produk: ["Kue Basah", "Jajanan Tradisional", "Makanan Ringan"],
        deskripsi: "Produsen makanan basah dengan resep turun temurun sejak 2015",
        harga: "-",
        jamOperasional: "06:00 - 17:00 WIB",
        tahunBerdiri: "2015",
      },
    ],
  },
  "karanglo-2": {
    nama: "Dusun Karanglo 2",
    jumlahUMKM: 15,
    fasilitas: ["Musola", "TPQ", "Lapangan Volly", "Lapangan Bola", "Sekolah Dasar"],
    potensi: "Kuliner Tradisional dan Peternakan",
    deskripsi: "Dusun dengan beragam usaha kuliner tradisional, peternakan sapi, dan warung kebutuhan sehari-hari",
    umkm: [
      {
        id: "umkm-k2-1",
        nama: "Warung Bu Sarmi",
        kategori: "Kuliner",
        pemilik: "Ibu Sarmi",
        kontak: "+6285643725765",
        alamat: "Karanglo 2 RT 07 RW 02",
        produk: ["Nasi Gudeg", "Soto Ayam", "Gado-gado", "Minuman Hangat"],
        deskripsi: "Warung makan yang sudah berdiri sejak 1997 dengan menu tradisional yang lezat",
        harga: "-",
        jamOperasional: "06:00 - 21:00 WIB",
        tahunBerdiri: "1997",
        gambar: "/placeholder.svg?height=200&width=300",
        galeri: [
          "/placeholder.svg?height=400&width=600",
          "/placeholder.svg?height=400&width=600",
          "/placeholder.svg?height=400&width=600"
        ]
      },
      {
        id: "umkm-k2-2",
        nama: "Getuk Talas Bu Murni",
        kategori: "Kuliner",
        pemilik: "Ibu Murni",
        kontak: "+6285747021817",
        alamat: "Karanglo 2 RT 07 RW 02",
        produk: ["Getuk Talas", "Kue Tradisional", "Camilan Sehat"],
        deskripsi: "Produsen getuk talas segar dengan cita rasa khas dan bahan berkualitas",
        harga: "-",
        jamOperasional: "07:00 - 18:00 WIB",
        tahunBerdiri: "2019",
      },
      {
        id: "umkm-k2-3",
        nama: "Batagor Pak Sudarmanto",
        kategori: "Kuliner",
        pemilik: "Pak Sudarmanto",
        kontak: "-",
        alamat: "Karanglo 2 RT 07 RW 02",
        produk: ["Batagor", "Siomay", "Tahu Isi", "Kerupuk"],
        deskripsi: "Usaha batagor yang sudah berpengalaman sejak 2005 dengan rasa yang nikmat",
        harga: "-",
        jamOperasional: "15:00 - 22:00 WIB",
        tahunBerdiri: "2005",
      },
      {
        id: "umkm-k2-4",
        nama: "Getuk Talas Bu Ning Slamet",
        kategori: "Kuliner",
        pemilik: "Ibu Ning Slamet",
        kontak: "+6285325569639",
        alamat: "Karanglo 2 RT 07 RW 02",
        produk: ["Getuk Talas", "Kue Basah", "Jajanan Pasar"],
        deskripsi: "Produsen getuk talas dengan resep turun temurun dan kualitas terjaga",
        harga: "-",
        jamOperasional: "06:00 - 17:00 WIB",
        tahunBerdiri: "2019",
      },
      {
        id: "umkm-k2-5",
        nama: "Sayur Buntil Bu Partini",
        kategori: "Kuliner",
        pemilik: "Ibu Partini",
        kontak: "+6282136244921",
        alamat: "Karanglo 2 RT 07 RW 02",
        produk: ["Sayur Buntil", "Sayur Lodeh", "Lalapan", "Sambal"],
        deskripsi: "Spesialis sayur buntil dengan bumbu khas dan sayuran segar",
        harga: "-",
        jamOperasional: "10:00 - 20:00 WIB",
        tahunBerdiri: "2014",
      },
      {
        id: "umkm-k2-6",
        nama: "Kue Basah Bu Rohmiyati",
        kategori: "Kuliner",
        pemilik: "Ibu Rohmiyati",
        kontak: "+6285647775570",
        alamat: "Karanglo 2 RT 07 RW 02",
        produk: ["Klepon", "Onde-onde", "Kue Lapis", "Putu Ayu"],
        deskripsi: "Produsen kue basah tradisional dengan cita rasa autentik sejak 2015",
        harga: "-",
        jamOperasional: "05:00 - 17:00 WIB",
        tahunBerdiri: "2015",
      },
      {
        id: "umkm-k2-7",
        nama: "Susu Sapi Pak Fani Nuraini",
        kategori: "Peternakan",
        pemilik: "Pak Fani Nuraini",
        kontak: "+6281536060672",
        alamat: "Karanglo 2 RT 06 RW 02",
        produk: ["Susu Sapi Segar", "Susu Pasteurisasi", "Yogurt", "Keju"],
        deskripsi: "Peternakan sapi dengan susu segar berkualitas tinggi sejak 2020",
        harga: "-",
        jamOperasional: "05:00 - 18:00 WIB",
        tahunBerdiri: "2020",
      },
      {
        id: "umkm-k2-8",
        nama: "Warung Lilis Setyawati",
        kategori: "Kuliner",
        pemilik: "Lilis Setyawati",
        kontak: "+6282003339628",
        alamat: "Karanglo 2 RT 06 RW 02",
        produk: ["Nasi Campur", "Ayam Goreng", "Sayur Asem", "Es Teh"],
        deskripsi: "Warung makan dengan menu lengkap dan harga terjangkau sejak 2018",
        harga: "-",
        jamOperasional: "06:00 - 21:00 WIB",
        tahunBerdiri: "2018",
      },
      {
        id: "umkm-k2-9",
        nama: "Kue Basah Bu Nur Latifah",
        kategori: "Kuliner",
        pemilik: "Ibu Nur Latifah",
        kontak: "+6288216274412",
        alamat: "Karanglo 2 RT 06 RW 02",
        produk: ["Kue Basah", "Jajanan Pasar", "Kue Tradisional"],
        deskripsi: "Usaha kue basah yang baru berkembang sejak 2023 dengan kualitas terjamin",
        harga: "-",
        jamOperasional: "05:30 - 16:00 WIB",
        tahunBerdiri: "2023",
      },
      {
        id: "umkm-k2-10",
        nama: "Jamu Bu Muryati",
        kategori: "Jasa",
        pemilik: "Ibu Muryati",
        kontak: "+6285706392359",
        alamat: "Karanglo 2 RT 05 RW 02",
        produk: ["Jamu Tradisional", "Jamu Kunyit Asam", "Jamu Beras Kencur", "Herbal Sehat"],
        deskripsi: "Penjual jamu tradisional dengan ramuan herbal alami sejak 2012",
        harga: "-",
        jamOperasional: "06:00 - 17:00 WIB",
        tahunBerdiri: "2012",
      },
      {
        id: "umkm-k2-11",
        nama: "Geprek Rahayu Ningsih",
        kategori: "Kuliner",
        pemilik: "Rahayu Ningsih",
        kontak: "+6285799211370",
        alamat: "Karanglo 2 RT 05 RW 02",
        produk: ["Ayam Geprek", "Nasi Ayam Geprek", "Tahu Geprek", "Es Jeruk"],
        deskripsi: "Warung ayam geprek dengan sambal pedas yang menggugah selera",
        harga: "-",
        jamOperasional: "16:00 - 23:00 WIB",
        tahunBerdiri: "-",
      },
      {
        id: "umkm-k2-12",
        nama: "Parsel & Warung Bu Bagio",
        kategori: "Retail",
        pemilik: "Ibu Bagio",
        kontak: "+6281328812873",
        alamat: "Karanglo 2 RT 05 RW 02",
        produk: ["Parsel Lebaran", "Sembako", "Kebutuhan Harian", "Snack"],
        deskripsi: "Usaha parsel dan warung kelontong yang melayani berbagai kebutuhan sejak 2011",
        harga: "-",
        jamOperasional: "06:00 - 22:00 WIB",
        tahunBerdiri: "2011",
      },
      {
        id: "umkm-k2-13",
        nama: "Susu Sapi Murni Nurhidayati",
        kategori: "Peternakan",
        pemilik: "Nurhidayati",
        kontak: "+6285814958943",
        alamat: "Karanglo 2 RT 05 RW 02",
        produk: ["Susu Sapi Murni", "Susu Pasteurisasi", "Produk Olahan Susu"],
        deskripsi: "Peternakan sapi dengan produksi susu murni berkualitas tinggi sejak 2020",
        harga: "-",
        jamOperasional: "05:00 - 17:00 WIB",
        tahunBerdiri: "2020",
      },
      {
        id: "umkm-k2-14",
        nama: "Produksi Kue Narochiyah",
        kategori: "Kuliner",
        pemilik: "Narochiyah",
        kontak: "+6285712017050",
        alamat: "Karanglo 2 RT 05 RW 02",
        produk: ["Kue Kering", "Kue Ulang Tahun", "Roti Manis", "Donat"],
        deskripsi: "Usaha produksi kue dengan berbagai varian dan pesanan custom sejak 2019",
        harga: "-",
        jamOperasional: "07:00 - 19:00 WIB",
        tahunBerdiri: "2019",
      },
      {
        id: "umkm-k2-15",
        nama: "Snack Solikhah",
        kategori: "Kuliner",
        pemilik: "Solikhah",
        kontak: "+6288806214834",
        alamat: "Karanglo 2 RT 05 RW 02",
        produk: ["Keripik", "Kacang", "Snack Tradisional", "Camilan Sehat"],
        deskripsi: "Produsen berbagai macam snack dan camilan berkualitas sejak 2015",
        harga: "-",
        jamOperasional: "08:00 - 18:00 WIB",
        tahunBerdiri: "2015",
      },
    ],
  },
  kemiri: {
    nama: "Dusun Kemiri",
    jumlahUMKM: 11,
    fasilitas: ["Musola", "TPQ", "Lapangan Volly","Taman Kanak-Kanak"],
    potensi: "Industri Makanan dan Jasa Keuangan",
    deskripsi: "Dusun dengan industri tahu-tempe yang kuat, kuliner tradisional, dan layanan keuangan modern",
    umkm: [
      {
        id: "umkm-km-1",
        nama: "Agen BRI LINK Ibu Betty",
        kategori: "Jasa",
        pemilik: "Betty Woro Safitri",
        kontak: "+6288806619271",
        alamat: "Kemiri RT 009 RW 003",
        produk: ["Transfer Uang", "Pembayaran Tagihan", "Top Up Pulsa", "Layanan Perbankan"],
        deskripsi: "Agen BRI LINK yang menyediakan layanan perbankan dan keuangan untuk masyarakat",
        harga: "-",
        jamOperasional: "08:00 - 16:00 WIB",
        tahunBerdiri: "2025",
        email: "safitribetty61@gmail.com",
        gambar: "/placeholder.svg?height=200&width=300",
        galeri: [
          "/placeholder.svg?height=400&width=600",
          "/placeholder.svg?height=400&width=600",
          "/placeholder.svg?height=400&width=600"
        ]
      },
      {
        id: "umkm-km-2",
        nama: "Pabrik Tahu Sumber Roso",
        kategori: "Kuliner",
        pemilik: "Bp. Asrodin",
        kontak: "+6285748558265",
        alamat: "Kemiri RT 014 RW 004",
        produk: ["Tahu Segar", "Tahu Goreng", "Tahu Putih", "Produk Olahan Tahu"],
        deskripsi: "Pabrik tahu dengan produksi besar dan kualitas terjamin untuk kebutuhan masyarakat",
        harga: "-",
        jamOperasional: "04:00 - 16:00 WIB",
        tahunBerdiri: "-",
        email: "asrodinrodin931@gmail.com",
      },
      {
        id: "umkm-km-3",
        nama: "Warung Kelontong Asrodi",
        kategori: "Retail",
        pemilik: "Bp. Asrodi",
        kontak: "+62815104890",
        alamat: "Kemiri RT 014 RW 004",
        produk: ["Sembako", "Kebutuhan Harian", "Minuman", "Snack"],
        deskripsi: "Warung kelontong lengkap yang melayani kebutuhan sehari-hari masyarakat sejak 2014",
        harga: "-",
        jamOperasional: "06:00 - 22:00 WIB",
        tahunBerdiri: "2014",
      },
      {
        id: "umkm-km-4",
        nama: "Jhons' Kusen",
        kategori: "Kerajinan",
        pemilik: "Nuryono",
        kontak: "+6285743804459",
        alamat: "Kemiri RT 014 RW 004",
        produk: ["Kusen Kayu", "Pintu", "Jendela", "Furniture Custom"],
        deskripsi: "Spesialis pembuatan kusen kayu dan furniture dengan kualitas tinggi sejak 2008",
        harga: "-",
        jamOperasional: "07:00 - 17:00 WIB",
        tahunBerdiri: "2008",
      },
      {
        id: "umkm-km-5",
        nama: "Produksi Pothil Muslimah",
        kategori: "Kuliner",
        pemilik: "Ibu Muslimah",
        kontak: "+6289966671806",
        alamat: "Kemiri RT 014 RW 004",
        produk: ["Pothil", "Makanan Tradisional"],
        deskripsi: "Produsen pothil dengan cita rasa khas dan kualitas terjaga sejak 2020",
        harga: "-",
        jamOperasional: "07:00 - 17:00 WIB",
        tahunBerdiri: "2020",
      },
      {
        id: "umkm-km-6",
        nama: "Produksi Tempe Arif",
        kategori: "Kuliner",
        pemilik: "Arif Nur Huda",
        kontak: "+6285641839703",
        alamat: "Kemiri RT 012 RW 004",
        produk: ["Tempe Segar", "Tempe Goreng", "Keripik Tempe"],
        deskripsi: "Produsen tempe segar dengan kualitas terbaik yang baru memulai usaha tahun 2024",
        harga: "-",
        jamOperasional: "05:00 - 17:00 WIB",
        tahunBerdiri: "2024",
        email: "faliihjori@gmail.com",
      },
      {
        id: "umkm-km-7",
        nama: "Produksi Tempe Bu Juminah",
        kategori: "Kuliner",
        pemilik: "Ibu Juminah",
        kontak: "-",
        alamat: "Kemiri RT 012 RW 004",
        produk: ["Tempe Tradisional", "Tempe Segar", "Olahan Tempe"],
        deskripsi: "Produsen tempe legendaris dengan pengalaman 35 tahun sejak 1990",
        harga: "-",
        jamOperasional: "04:00 - 16:00 WIB",
        tahunBerdiri: "1990",
      },
      {
        id: "umkm-km-8",
        nama: "Mie Ayam Bu Sulastri",
        kategori: "Kuliner",
        pemilik: "Ibu Sulastri",
        kontak: "+6285643319538",
        alamat: "Kemiri RT 012 RW 004",
        produk: ["Mie Ayam", "Bakso", "Pangsit", "Minuman"],
        deskripsi: "Warung mie ayam dengan kuah gurih dan topping lengkap sejak 2012",
        harga: "-",
        jamOperasional: "10:00 - 21:00 WIB",
        tahunBerdiri: "2012",
      },
      {
        id: "umkm-km-9",
        nama: "Pabrik Tahu Budiyoni",
        kategori: "Kuliner",
        pemilik: "Bapak Budiyoni",
        kontak: "+6285641839714",
        alamat: "Kemiri RT 011 RW 003",
        produk: ["Tahu Segar", "Tahu Putih", "Tahu Goreng", "Produk Tahu"],
        deskripsi: "Pabrik tahu dengan pengalaman panjang sejak 1987 dan kualitas terjamin",
        harga: "-",
        jamOperasional: "03:00 - 15:00 WIB",
        tahunBerdiri: "1987",
      },
      {
        id: "umkm-km-10",
        nama: "Produksi Tahu Bu Anik",
        kategori: "Kuliner",
        pemilik: "Ibu Anik",
        kontak: "+6295366100489",
        alamat: "Kemiri RT 011 RW 003 (Rumah: RT 010 RW 003)",
        produk: ["Tahu Segar", "Tahu Goreng", "Olahan Tahu"],
        deskripsi: "Produsen tahu dengan kualitas baik dan pelayanan memuaskan sejak 2007",
        harga: "-",
        jamOperasional: "04:00 - 16:00 WIB",
        tahunBerdiri: "2007",
      },
      {
        id: "umkm-km-11",
        nama: "Produksi Pothil Sri Winarsih",
        kategori: "Kuliner",
        pemilik: "Ibu Sri Winarsih",
        kontak: "+6285877168901",
        alamat: "Kemiri RT 011 RW 003",
        produk: ["Pothil", "Makanan Tradisional"],
        deskripsi: "Melanjutkan usaha pothil dengan resep tradisional mulai tahun 2025",
        harga: "-",
        jamOperasional: "07:00 - 17:00 WIB",
        tahunBerdiri: "2025",
        email: "winarsihh1235@gmail.com",
      },
    ],
  },

  gumuk: {
    nama: "Dusun Gumuk",
    jumlahUMKM: 3,
    fasilitas: ["Musola", "TPQ", "Lapangan Volly"],
    potensi: "Kerajinan Tangan dan Industri Makanan",
    deskripsi:
      "Dusun dengan berbagai kerajinan tangan, industri makanan tradisional, dan usaha rumahan yang berkembang",
    umkm: [
      {
        id: "umkm-gm-8",
        nama: "Jenang Blendung Muslimah",
        kategori: "Kuliner",
        pemilik: "Muslimah",
        kontak: "-",
        alamat: "Gumuk",
        produk: ["Jenang Blendung", "Jenang Tradisional"],
        deskripsi: "Produsen jenang blendung dengan cita rasa khas sejak 2005",
        harga: "-",
        jamOperasional: "07:00 - 17:00 WIB",
        tahunBerdiri: "2005",
      },
      {
        id: "umkm-gm-9",
        nama: "Cilok Pak Fauzi",
        kategori: "Kuliner",
        pemilik: "Bapak Fauzi",
        kontak: "+6289673310762",
        alamat: "Gumuk",
        produk: ["Cilok", "Bakso Bakar", "Siomay", "Batagor"],
        deskripsi: "Penjual cilok dan makanan ringan dengan cita rasa yang lezat",
        harga: "-",
        jamOperasional: "15:00 - 22:00 WIB",
        tahunBerdiri: "-",
      },
      {
        id: "umkm-gm-10",
        nama: "Potel Mularomadhon",
        kategori: "Kuliner",
        pemilik: "Mularomadhon",
        kontak: "+6287136348901",
        alamat: "Gumuk RT 15 RW 05",
        produk: ["Potel", "Makanan Tradisional"],
        deskripsi: "Produsen potel dengan resep khas dan kualitas terjaga sejak 2015",
        harga: "-",
        jamOperasional: "07:00 - 17:00 WIB",
        tahunBerdiri: "2015",
      },
    ],
  },
  glagah: {
    nama: "Dusun Glagah",
    jumlahUMKM: 10,
    fasilitas: ["Musola", "TPQ", "Lapangan Volly"],
    potensi: "Pusat Administrasi dan Perdagangan",
    deskripsi: "Pusat pemerintahan desa dengan beragam usaha dari warung, kerajinan, hingga jasa teknologi",
    umkm: [
      {
        id: "umkm-gl-1",
        nama: "Warung Bu Semi",
        kategori: "Kuliner",
        pemilik: "Ibu Semi",
        kontak: "-",
        alamat: "Glagah RT 25 RW 07",
        produk: ["Nasi Campur", "Minuman", "Makanan Ringan"],
        deskripsi: "Warung makan dengan menu lengkap yang baru buka sejak 2022",
        harga: "-",
        jamOperasional: "06:00 - 21:00 WIB",
        tahunBerdiri: "2022",
      },
      {
        id: "umkm-gl-2",
        nama: "Warung Danang Agus",
        kategori: "Kuliner",
        pemilik: "Danang Agus",
        kontak: "+6285176835034",
        alamat: "Glagah RT 25 RW 07",
        produk: ["Makanan Siap Saji", "Minuman", "Snack"],
        deskripsi: "Warung dengan pelayanan cepat dan menu beragam sejak 2020",
        harga: "-",
        jamOperasional: "07:00 - 22:00 WIB",
        tahunBerdiri: "2020",
      },
      {
        id: "umkm-gl-3",
        nama: "Warung Bu Rohayah",
        kategori: "Kuliner",
        pemilik: "Ibu Rohayah",
        kontak: "-",
        alamat: "Glagah RT 25 RW 07",
        produk: ["Masakan Tradisional", "Sayur Mayur", "Lauk Pauk"],
        deskripsi: "Warung legendaris yang sudah melayani masyarakat selama 50 tahun",
        harga: "-",
        jamOperasional: "05:00 - 20:00 WIB",
        tahunBerdiri: "50 tahun yang lalu",
      },
      {
        id: "umkm-gl-4",
        nama: "Kerajinan Kayu Pak Supriyadi",
        kategori: "Kerajinan",
        pemilik: "Pak Supriyadi",
        kontak: "+6285877544988",
        alamat: "Glagah RT 24 RW 07",
        produk: ["Furniture Kayu", "Kerajinan Kayu", "Custom Design"],
        deskripsi: "Pengrajin kayu berpengalaman dengan kualitas tinggi sejak 2015",
        harga: "-",
        jamOperasional: "08:00 - 17:00 WIB",
        tahunBerdiri: "2015",
      },
      {
        id: "umkm-gl-5",
        nama: "Warung Kelontong Mbah Saminah",
        kategori: "Retail",
        pemilik: "Mbah Saminah",
        kontak: "-",
        alamat: "Glagah RT 24 RW 07",
        produk: ["Sembako", "Kebutuhan Harian", "Minuman", "Snack"],
        deskripsi: "Warung kelontong lengkap yang melayani kebutuhan sehari-hari sejak 2020",
        harga: "-",
        jamOperasional: "06:00 - 22:00 WIB",
        tahunBerdiri: "2020",
      },
      {
        id: "umkm-gl-6",
        nama: "Bengkel AC Mobil Pak Tuji",
        kategori: "Jasa",
        pemilik: "Pak Tuji",
        kontak: "+6288215424460",
        alamat: "Glagah RT 22 RW 07",
        produk: ["Service AC Mobil", "Perbaikan AC", "Spare Part AC"],
        deskripsi: "Bengkel spesialis AC mobil dengan teknisi berpengalaman sejak 2005",
        harga: "-",
        jamOperasional: "08:00 - 17:00 WIB",
        tahunBerdiri: "2005",
      },
      {
        id: "umkm-gl-7",
        nama: "Rumah Jahit Bu Utami",
        kategori: "Jasa",
        pemilik: "Ibu Utami",
        kontak: "+6285736934242",
        alamat: "Glagah RT 23 RW 07",
        produk: ["Jahit Pakaian", "Seragam", "Kebaya", "Alterasi"],
        deskripsi: "Jasa jahit dengan kualitas rapi dan harga terjangkau sejak 2015",
        harga: "-",
        jamOperasional: "08:00 - 17:00 WIB",
        tahunBerdiri: "2015",
      },
      {
        id: "umkm-gl-8",
        nama: "Bakso Pak Mimi",
        kategori: "Kuliner",
        pemilik: "Endang / Kalimi",
        kontak: "+6285729972310",
        alamat: "Glagah RT 23 RW 07",
        produk: ["Bakso", "Mie Ayam", "Pangsit", "Minuman"],
        deskripsi: "Bakso dengan kuah gurih dan bakso kenyal yang terkenal sejak 2020",
        harga: "-",
        jamOperasional: "10:00 - 22:00 WIB",
        tahunBerdiri: "2020",
      },
      {
        id: "umkm-gl-9",
        nama: "Service Elektronik Pak Sudarsin",
        kategori: "Jasa",
        pemilik: "Pak Sudarsin",
        kontak: "+6285738410322",
        alamat: "Glagah RT 23 RW 07",
        produk: ["Service TV", "Service Radio", "Elektronik Rumah", "Spare Part"],
        deskripsi: "Jasa service elektronik dengan teknisi ahli sejak 2005",
        harga: "-",
        jamOperasional: "08:00 - 17:00 WIB",
        tahunBerdiri: "2005",
      },
      {
        id: "umkm-gl-10",
        nama: "Penggilingan Padi Pak Nandir",
        kategori: "Jasa",
        pemilik: "Pak Nandir",
        kontak: "+6282003843901",
        alamat: "Glagah RT 25 RW 07",
        produk: ["Giling Padi", "Beras", "Dedak", "Jasa Penggilingan"],
        deskripsi: "Penggilingan padi modern dengan hasil berkualitas sejak 2021",
        harga: "-",
        jamOperasional: "06:00 - 18:00 WIB",
        tahunBerdiri: "2021",
      },
    ],
  },
  "kali-tengah": {
    nama: "Dusun Kali Tengah",
    jumlahUMKM: 5,
    fasilitas: ["Musola", "TPQ", "Lapangan Volly"],
    potensi: "Wisata Alam dan Perikanan",
    deskripsi: "Dusun yang dilalui sungai dengan potensi wisata alam dan budidaya ikan",
    umkm: [
      {
        id: "umkm-kt-3",
        nama: "Jenang Bu Siti Hanifah",
        kategori: "Kuliner",
        pemilik: "Siti Hanifah",
        kontak: "+6283197351680",
        alamat: "Kali Tengah RT 17 RW 05",
        produk: ["Jenang Tradisional", "Jenang Ketan", "Jenang Gula Merah"],
        deskripsi: "Produsen jenang tradisional dengan resep turun temurun yang autentik",
        harga: "-",
        jamOperasional: "07:00 - 18:00 WIB",
        tahunBerdiri: "Turun temurun",
      },
      {
        id: "umkm-kt-4",
        nama: "Cis Stik Sofia",
        kategori: "Kuliner",
        pemilik: "Sumaryani",
        kontak: "+6283839575342",
        alamat: "Kali Tengah",
        produk: ["Cis Stik", "Makanan Ringan", "Snack"],
        deskripsi: "Produsen cis stik dengan brand Sofia yang renyah dan lezat sejak 2017",
        harga: "-",
        jamOperasional: "08:00 - 18:00 WIB",
        tahunBerdiri: "2017",
      },
      {
        id: "umkm-kt-5",
        nama: "Makanan Basah Sumarmi",
        kategori: "Kuliner",
        pemilik: "Sumarmi",
        kontak: "+6289532907565",
        alamat: "Kali Tengah",
        produk: ["Kue Basah", "Jajanan Pasar", "Makanan Tradisional"],
        deskripsi: "Produsen makanan basah dengan berbagai varian dan cita rasa tradisional sejak 2020",
        harga: "-",
        jamOperasional: "06:00 - 17:00 WIB",
        tahunBerdiri: "2020",
      },
    ],
  },
  sanggrahan: {
    nama: "Dusun Sanggrahan",
    jumlahUMKM: 4,
    fasilitas: ["Musola", "TPQ", "Gereja", "Lapangan Volly"],
    potensi: "Industri Makanan dan Kerajinan",
    deskripsi: "Dusun dengan industri potil dan makanan tradisional yang berkembang",
    umkm: [
      {
        id: "umkm-sg-1",
        nama: "Produksi Potil Bu Siti Khotijah",
        kategori: "Kuliner",
        pemilik: "Ibu Siti Khotijah",
        kontak: "+6285643319538",
        alamat: "Sanggrahan RT 18 RW 06",
        produk: ["Potil", "Makanan Tradisional", "Camilan Khas"],
        deskripsi: "Produsen potil dengan resep turun temurun dan cita rasa autentik sejak 2015",
        harga: "-",
        jamOperasional: "07:00 - 17:00 WIB",
        tahunBerdiri: "2015",
      },
      {
        id: "umkm-sg-2",
        nama: "Kerajinan Anyaman Bu Sumirah",
        kategori: "Kerajinan",
        pemilik: "Ibu Sumirah",
        kontak: "+6285877544988",
        alamat: "Sanggrahan RT 19 RW 06",
        produk: ["Anyaman Bambu", "Tas Anyaman", "Tempat Nasi", "Kerajinan Tangan"],
        deskripsi: "Pengrajin anyaman bambu dengan kualitas tinggi dan desain menarik sejak 2010",
        harga: "-",
        jamOperasional: "08:00 - 16:00 WIB",
        tahunBerdiri: "2010",
      },
      {
        id: "umkm-sg-3",
        nama: "Warung Kelontong Pak Joko",
        kategori: "Retail",
        pemilik: "Pak Joko Susilo",
        kontak: "+6288215424460",
        alamat: "Sanggrahan RT 20 RW 06",
        produk: ["Sembako", "Kebutuhan Harian", "Minuman", "Snack"],
        deskripsi: "Warung kelontong yang melayani kebutuhan masyarakat dengan lengkap sejak 2018",
        harga: "-",
        jamOperasional: "06:00 - 22:00 WIB",
        tahunBerdiri: "2018",
      },
      {
        id: "umkm-sg-4",
        nama: "Makanan Basah Bu Endang",
        kategori: "Kuliner",
        pemilik: "Ibu Endang Suryani",
        kontak: "+6285736934242",
        alamat: "Sanggrahan RT 21 RW 06",
        produk: ["Kue Basah", "Klepon", "Onde-onde", "Jajanan Pasar"],
        deskripsi: "Produsen makanan basah tradisional dengan berbagai varian sejak 2020",
        harga: "-",
        jamOperasional: "05:00 - 16:00 WIB",
        tahunBerdiri: "2020",
      },
    ],
  },
}

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function DusunDetailPage({ params }: PageProps) {
  const { id } = await params
  const dusun = dusunData[id as keyof typeof dusunData]

  if (!dusun) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium">
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
        </div>
      </div>

      {/* Dusun Info Section */}
      <section className="py-8 bg-gradient-to-r from-slate-400 to-slate-500 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">{dusun.nama}</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">{dusun.deskripsi}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="bg-white/10 border-white/20 text-white">
              <CardContent className="p-6 text-center">
                <Building2 className="w-8 h-8 mx-auto mb-3" />
                <h3 className="text-2xl font-bold mb-1">{dusun.jumlahUMKM}</h3>
                <p className="text-sm opacity-90">Total UMKM</p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 text-white">
              <CardContent className="p-6 text-center">
                <Zap className="w-8 h-8 mx-auto mb-3" />
                <h3 className="text-lg font-bold mb-1">Potensi Utama</h3>
                <p className="text-sm opacity-90">{dusun.potensi}</p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 text-white">
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 mx-auto mb-3" />
                <h3 className="text-lg font-bold mb-1">Fasilitas</h3>
                <p className="text-sm opacity-90">{dusun.fasilitas.length} Fasilitas</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Fasilitas Section */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Fasilitas Umum</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {dusun.fasilitas.map((fasilitas, index) => (
              <Badge key={index} variant="secondary" className="px-4 py-2 text-sm flex items-center gap-2">
                {getFacilityIcon(fasilitas)}
                {fasilitas}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* UMKM Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Daftar UMKM di {dusun.nama}</h2>

          {dusun.umkm && dusun.umkm.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dusun.umkm.map((umkm) => (
                <UMKMCard key={umkm.id} umkm={umkm} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Data UMKM untuk dusun ini sedang dalam proses pengumpulan.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
