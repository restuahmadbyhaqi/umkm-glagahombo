"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { MapPin, Phone, Clock, DollarSign, Package, User, MessageCircle, Camera } from 'lucide-react'

interface UMKM {
  id: string
  nama: string
  kategori: string
  pemilik: string
  kontak: string
  alamat: string
  produk: string[]
  deskripsi: string
  harga: string
  jamOperasional: string
  gambar?: string // Optional custom image
  galeri?: string[] // Optional image gallery
}

interface UMKMCardProps {
  umkm: UMKM
}

export default function UMKMCard({ umkm }: UMKMCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const getCategoryColor = (kategori: string) => {
    switch (kategori.toLowerCase()) {
      case "kuliner":
        return "bg-orange-100 text-orange-800"
      case "kerajinan":
        return "bg-purple-100 text-purple-800"
      case "pertanian":
        return "bg-green-100 text-green-800"
      case "peternakan":
        return "bg-blue-100 text-blue-800"
      case "perikanan":
        return "bg-cyan-100 text-cyan-800"
      case "jasa":
        return "bg-yellow-100 text-yellow-800"
      case "retail":
        return "bg-gray-100 text-gray-800"
      case "wisata":
        return "bg-pink-100 text-pink-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getSpecificImageQuery = (kategori: string, nama: string, pemilik: string) => {
    const namaLower = nama.toLowerCase()
    const kategoriLower = kategori.toLowerCase()
    const pemilikLower = pemilik.toLowerCase()
    
    // Very specific queries based on exact business names and owners
    if (namaLower.includes("tempe bu kasinem")) return "Indonesian woman making fresh tempe soybean cake traditional kitchen"
    if (namaLower.includes("toko pakan anugrah")) return "Indonesian animal feed store bags of chicken cattle feed"
    if (namaLower.includes("makanan basah") && namaLower.includes("sri wahyuni")) return "Indonesian traditional wet cakes kue basah colorful display"
    if (namaLower.includes("tina rumah jahit")) return "Indonesian woman sewing machine tailor shop uniforms"
    if (namaLower.includes("warung kelontong") && namaLower.includes("mebel")) return "Indonesian grocery store with wooden furniture display"
    if (namaLower.includes("produksi tahu bu maryati")) return "Indonesian tofu production white fresh tofu blocks"
    if (namaLower.includes("toko bu srivera")) return "Indonesian traditional grocery store shelves products"
    if (namaLower.includes("kerajinan aluminium barul")) return "Indonesian aluminum glass craft workshop tools"
    if (namaLower.includes("kupat tahu mbah suyati")) return "Indonesian kupat tahu traditional food elderly woman cooking"
    if (namaLower.includes("multi usaha bu sriwahyuningsih")) return "Indonesian woman multiple business sewing tempe trash bins"
    if (namaLower.includes("kecambah bu iing")) return "Indonesian fresh bean sprouts kecambah production"
    if (namaLower.includes("rumah jahit triana")) return "Indonesian modern sewing shop kebaya dress making"
    if (namaLower.includes("kerajinan bambu pak budiharto")) return "Indonesian man weaving bamboo chili containers"
    if (namaLower.includes("makanan basah ratna")) return "Indonesian traditional wet cakes klepon onde-onde"
    if (namaLower.includes("catering pramulasih")) return "Indonesian catering service food boxes prasmanan"
    if (namaLower.includes("getuk suci")) return "Indonesian getuk traditional cassava cake colorful"
    if (namaLower.includes("makanan basah restinah")) return "Indonesian traditional wet cakes market display"
    
    // Karanglo 2 specific
    if (namaLower.includes("warung bu sarmi")) return "Indonesian traditional warung gudeg soto ayam"
    if (namaLower.includes("getuk talas bu murni")) return "Indonesian getuk talas purple taro cake traditional"
    if (namaLower.includes("batagor pak sudarmanto")) return "Indonesian batagor siomay street food cart"
    if (namaLower.includes("getuk talas bu ning slamet")) return "Indonesian elderly woman making getuk talas"
    if (namaLower.includes("sayur buntil bu partini")) return "Indonesian sayur buntil traditional vegetable dish"
    if (namaLower.includes("kue basah bu rohmiyati")) return "Indonesian klepon onde-onde kue lapis traditional cakes"
    if (namaLower.includes("susu sapi pak fani")) return "Indonesian dairy farm fresh milk bottles cow"
    if (namaLower.includes("warung lilis setyawati")) return "Indonesian warung nasi campur ayam goreng"
    if (namaLower.includes("kue basah bu nur latifah")) return "Indonesian fresh traditional wet cakes display"
    if (namaLower.includes("jamu bu muryati")) return "Indonesian traditional herbal medicine jamu seller"
    if (namaLower.includes("geprek rahayu ningsih")) return "Indonesian ayam geprek spicy chicken dish"
    if (namaLower.includes("parsel") && namaLower.includes("bu bagio")) return "Indonesian lebaran gift baskets parsel display"
    if (namaLower.includes("susu sapi murni nurhidayati")) return "Indonesian fresh cow milk dairy farm woman"
    if (namaLower.includes("produksi kue narochiyah")) return "Indonesian cake production birthday cakes donuts"
    if (namaLower.includes("snack solikhah")) return "Indonesian traditional snacks keripik kacang display"
    
    // Kemiri specific
    if (namaLower.includes("agen bri link")) return "Indonesian banking agent service BRI LINK counter"
    if (namaLower.includes("pabrik tahu sumber roso")) return "Indonesian large tofu factory production white tofu"
    if (namaLower.includes("warung kelontong asrodi")) return "Indonesian traditional grocery store sembako"
    if (namaLower.includes("jhons kusen")) return "Indonesian wooden door frame carpentry workshop"
    if (namaLower.includes("produksi pothil muslimah")) return "Indonesian traditional pothil snack production"
    if (namaLower.includes("produksi tempe arif")) return "Indonesian young man making fresh tempe"
    if (namaLower.includes("produksi tempe bu juminah")) return "Indonesian elderly woman traditional tempe making 35 years"
    if (namaLower.includes("mie ayam bu sulastri")) return "Indonesian mie ayam chicken noodle soup bowl"
    if (namaLower.includes("pabrik tahu budiyoni")) return "Indonesian traditional tofu factory since 1987"
    if (namaLower.includes("produksi tahu bu anik")) return "Indonesian woman tofu production fresh white tofu"
    if (namaLower.includes("produksi pothil sri winarsih")) return "Indonesian traditional pothil making 2025"
    
    // Gumuk specific
    if (namaLower.includes("jenang blendung muslimah")) return "Indonesian jenang blendung traditional sweet dessert"
    if (namaLower.includes("cilok pak fauzi")) return "Indonesian cilok bakso bakar street food"
    if (namaLower.includes("potel mularomadhon")) return "Indonesian traditional potel snack making"
    
    // Glagah specific
    if (namaLower.includes("warung bu semi")) return "Indonesian warung nasi campur 2022"
    if (namaLower.includes("warung danang agus")) return "Indonesian fast food warung modern service"
    if (namaLower.includes("warung bu rohayah")) return "Indonesian legendary warung 50 years traditional cooking"
    if (namaLower.includes("kerajinan kayu pak supriyadi")) return "Indonesian wood craft furniture custom design"
    if (namaLower.includes("warung kelontong mbah saminah")) return "Indonesian elderly woman grocery store traditional"
    if (namaLower.includes("bengkel ac mobil pak tuji")) return "Indonesian automotive AC repair shop tools"
    if (namaLower.includes("rumah jahit bu utami")) return "Indonesian sewing shop kebaya seragam alterasi"
    if (namaLower.includes("bakso pak mimi")) return "Indonesian bakso meatball soup delicious"
    if (namaLower.includes("service elektronik pak sudarsin")) return "Indonesian electronics repair TV radio service"
    if (namaLower.includes("penggilingan padi pak nandir")) return "Indonesian rice mill modern processing machine"
    
    // Kali Tengah specific
    if (namaLower.includes("budidaya ikan lele")) return "Indonesian catfish aquaculture pond modern system"
    if (namaLower.includes("wisata sungai kali tengah")) return "Indonesian river tourism beautiful natural scenery boat"
    if (namaLower.includes("jenang bu siti hanifah")) return "Indonesian traditional jenang ketan gula merah"
    if (namaLower.includes("cis stik sofia")) return "Indonesian cis stik snack brand Sofia crispy"
    if (namaLower.includes("makanan basah sumarmi")) return "Indonesian traditional wet cakes jajanan pasar"
    
    // Sanggrahan specific
    if (namaLower.includes("produksi potil bu siti khotijah")) return "Indonesian traditional potil snack authentic recipe"
    if (namaLower.includes("kerajinan anyaman bu sumirah")) return "Indonesian bamboo weaving handicraft bags baskets"
    if (namaLower.includes("warung kelontong pak joko")) return "Indonesian grocery store complete daily needs"
    if (namaLower.includes("makanan basah bu endang")) return "Indonesian wet cakes klepon onde-onde traditional"
    
    // General category fallbacks with more specific details
    switch (kategoriLower) {
      case "kuliner":
        if (namaLower.includes("tempe")) return "Indonesian fresh tempe soybean cake traditional production"
        if (namaLower.includes("tahu")) return "Indonesian white tofu blocks fresh production"
        if (namaLower.includes("warung")) return "Indonesian traditional warung food stall local dishes"
        if (namaLower.includes("bakso")) return "Indonesian meatball soup bakso delicious hot"
        if (namaLower.includes("getuk")) return "Indonesian getuk traditional cassava cake colorful"
        if (namaLower.includes("jenang")) return "Indonesian jenang traditional sweet dessert"
        return "Indonesian traditional food restaurant authentic cuisine"
      case "kerajinan":
        if (namaLower.includes("bambu")) return "Indonesian bamboo handicraft weaving traditional craft"
        if (namaLower.includes("kayu")) return "Indonesian wood craft furniture carpentry"
        if (namaLower.includes("anyaman")) return "Indonesian bamboo weaving baskets traditional"
        return "Indonesian handicraft traditional craft workshop"
      case "jasa":
        if (namaLower.includes("jahit")) return "Indonesian sewing tailor shop traditional clothing"
        if (namaLower.includes("bengkel")) return "Indonesian repair shop automotive service"
        if (namaLower.includes("service")) return "Indonesian electronics repair service professional"
        return "Indonesian small business service traditional"
      case "retail":
        return "Indonesian traditional grocery store warung kelontong"
      case "peternakan":
        return "Indonesian livestock dairy farm fresh milk"
      case "perikanan":
        return "Indonesian fish farming aquaculture pond system"
      case "wisata":
        return "Indonesian village tourism natural beautiful scenery"
      default:
        return "Indonesian small business traditional village community"
    }
  }

  // Get the main image (custom image or generated)
  const getMainImage = () => {
    if (umkm.gambar) {
      return umkm.gambar
    }
    return `/placeholder.svg?height=200&width=300&query=${getSpecificImageQuery(umkm.kategori, umkm.nama, umkm.pemilik)}`
  }

  // Get modal image (larger version)
  const getModalImage = () => {
    if (umkm.galeri && umkm.galeri.length > 0) {
      return umkm.galeri[currentImageIndex]
    }
    if (umkm.gambar) {
      return umkm.gambar
    }
    return `/placeholder.svg?height=400&width=600&query=${getSpecificImageQuery(umkm.kategori, umkm.nama, umkm.pemilik)}`
  }

  const nextImage = () => {
    if (umkm.galeri && umkm.galeri.length > 1) {
      setCurrentImageIndex((prev) => (prev + 1) % umkm.galeri!.length)
    }
  }

  const prevImage = () => {
    if (umkm.galeri && umkm.galeri.length > 1) {
      setCurrentImageIndex((prev) => (prev - 1 + umkm.galeri!.length) % umkm.galeri!.length)
    }
  }

  return (
    <>
      <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
        <CardHeader className="pb-3">
          <div className="relative h-48 mb-4 rounded-lg overflow-hidden group">
            <Image
              src={getMainImage() || "/placeholder.svg"}
              alt={umkm.nama}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
            />
            {/* Image indicator */}
            <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
              <Camera className="w-3 h-3" />
              {umkm.galeri ? umkm.galeri.length : 1}
            </div>
          </div>
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg font-bold text-gray-800 leading-tight">{umkm.nama}</CardTitle>
            <Badge className={`ml-2 ${getCategoryColor(umkm.kategori)}`}>{umkm.kategori}</Badge>
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-gray-600">
              <User className="w-4 h-4" />
              <span className="text-sm">{umkm.pemilik}</span>
            </div>

            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{umkm.alamat}</span>
            </div>

            {umkm.harga !== "-" && (
              <div className="flex items-center gap-2 text-gray-600">
                <DollarSign className="w-4 h-4" />
                <span className="text-sm font-medium">{umkm.harga}</span>
              </div>
            )}

            <p className="text-sm text-gray-600 line-clamp-2">{umkm.deskripsi}</p>

            <Button onClick={() => setIsModalOpen(true)} className="w-full mt-4">
              Lihat Detail
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Modal Detail UMKM */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-800">{umkm.nama}</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Gambar UMKM dengan Gallery */}
            <div className="relative h-64 rounded-lg overflow-hidden">
              <Image
                src={getModalImage() || "/k-1-9.png"}
                alt={umkm.nama}
                fill
                className="object-cover"
              />
              
              {/* Gallery Navigation */}
              {umkm.galeri && umkm.galeri.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                  >
                    ←
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                  >
                    →
                  </button>
                  
                  {/* Image Counter */}
                  <div className="absolute bottom-2 right-2 bg-black/50 text-white px-2 py-1 rounded-full text-xs">
                    {currentImageIndex + 1} / {umkm.galeri.length}
                  </div>
                </>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {umkm.galeri && umkm.galeri.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {umkm.galeri.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors ${
                      currentImageIndex === index ? 'border-blue-500' : 'border-gray-200'
                    }`}
                  >
                    <Image
                      src={img || "/placeholder.svg"}
                      alt={`${umkm.nama} ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Info Dasar */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-500">Pemilik</p>
                    <p className="font-semibold">{umkm.pemilik}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-500">Kontak</p>
                    <p className="font-semibold">{umkm.kontak}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-red-600" />
                  <div>
                    <p className="text-sm text-gray-500">Alamat</p>
                    <p className="font-semibold">{umkm.alamat}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-500">Jam Operasional</p>
                    <p className="font-semibold">{umkm.jamOperasional}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Kategori dan Harga */}
            <div className="flex items-center justify-between">
              <Badge className={`${getCategoryColor(umkm.kategori)} px-3 py-1`}>{umkm.kategori}</Badge>
              {umkm.harga !== "-" && (
                <div className="text-right">
                  <p className="text-sm text-gray-500">Kisaran Harga</p>
                  <p className="text-lg font-bold text-green-600">{umkm.harga}</p>
                </div>
              )}
            </div>

            {/* Deskripsi */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Tentang Usaha</h3>
              <p className="text-gray-600 leading-relaxed">{umkm.deskripsi}</p>
            </div>

            {/* Produk/Layanan */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Package className="w-5 h-5" />
                Produk & Layanan
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {umkm.produk.map((produk, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm font-medium text-gray-700">{produk}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tombol Kontak */}
            {umkm.kontak !== "-" && (
              <div className="pt-4">
                <Button
                  className="w-full bg-green-500 text-white border-green-500 hover:bg-green-600 hover:border-green-600"
                  onClick={() => {
                    const cleanNumber = umkm.kontak.replace(/[^0-9]/g, "")
                    const whatsappNumber = cleanNumber.startsWith("62") ? cleanNumber : `62${cleanNumber.substring(1)}`
                    window.open(`https://wa.me/${whatsappNumber}`, "_blank")
                  }}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
