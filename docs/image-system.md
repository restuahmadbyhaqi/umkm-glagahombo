# Sistem Gambar UMKM

## Overview
Sistem gambar UMKM memungkinkan setiap usaha memiliki gambar yang dapat disesuaikan dengan jenis usaha dan produk yang dijual.

## Fitur Utama

### 1. Gambar Custom per UMKM
- Setiap UMKM dapat memiliki gambar utama yang spesifik
- Gambar dapat berupa URL custom atau generated image dengan query khusus

### 2. Galeri Gambar
- Setiap UMKM dapat memiliki multiple gambar dalam galeri
- Navigasi gambar dengan tombol prev/next
- Thumbnail gallery untuk quick navigation

### 3. Query-based Image Generation
- Sistem menggunakan query yang sangat spesifik untuk setiap UMKM
- Query berdasarkan nama usaha, pemilik, dan kategori
- Fallback ke kategori umum jika tidak ada query spesifik

## Struktur Data

\`\`\`typescript
interface UMKM {
  id: string
  nama: string
  kategori: string
  pemilik: string
  // ... other fields
  gambar?: string        // Custom main image
  galeri?: string[]      // Image gallery
}
\`\`\`

## Cara Menggunakan

### 1. Menambah Gambar Custom
\`\`\`typescript
const umkm = {
  // ... other data
  gambar: "/placeholder.svg?height=200&width=300",
  galeri: [
    "/placeholder.svg?height=400&width=600",
    "/placeholder.svg?height=400&width=600",
    "/placeholder.svg?height=400&width=600"
  ]
}
\`\`\`

### 2. Query Examples
- **Tempe Production**: "Indonesian woman making fresh tempe soybean cake traditional kitchen"
- **Warung Food**: "Indonesian traditional warung gudeg soto ayam legendary restaurant"
- **Banking Service**: "Indonesian BRI LINK banking agent professional service counter"
- **Wood Craft**: "Indonesian wood craft furniture carpentry workshop tools"

### 3. Image Management
- Gunakan komponen `ImageManager` untuk mengelola gambar
- Dapat menambah/hapus gambar dari galeri
- Preview gambar sebelum disimpan

## Implementasi

### 1. Dalam UMKMCard Component
\`\`\`typescript
const getMainImage = () => {
  if (umkm.gambar) {
    return umkm.gambar
  }
  return `/placeholder.svg?height=200&width=300&query=${getSpecificImageQuery(...)}`
}
\`\`\`

### 2. Gallery Navigation
- Tombol prev/next untuk navigasi
- Image counter menunjukkan posisi saat ini
- Thumbnail gallery untuk quick access

### 3. Responsive Design
- Gambar menyesuaikan ukuran container
- Hover effects untuk interaktivitas
- Loading states untuk gambar

## Best Practices

### 1. Query Writing
- Gunakan deskripsi yang spesifik dan detail
- Sertakan konteks Indonesia untuk authenticity
- Tambahkan detail tentang kualitas dan suasana

### 2. Image Organization
- Gambar utama untuk card preview
- Galeri untuk detail modal
- Konsisten dalam aspect ratio

### 3. Performance
- Lazy loading untuk gambar
- Optimized image sizes
- Caching untuk frequently accessed images

## Contoh Implementasi

\`\`\`typescript
// UMKM dengan gambar custom
{
  id: "umkm-k1-1",
  nama: "Produksi Tempe Bu Kasinem",
  kategori: "Kuliner",
  pemilik: "Bu Kasinem",
  gambar: "/placeholder.svg?height=200&width=300",
  galeri: [
    "/placeholder.svg?height=400&width=600",
    "/placeholder.svg?height=400&width=600",
    "/placeholder.svg?height=400&width=600"
  ]
}
\`\`\`

## Future Enhancements

1. **Upload Real Images**: Integrasi dengan cloud storage
2. **Image Optimization**: Automatic resizing dan compression
3. **AI-Generated Images**: Integrasi dengan AI image generation
4. **Image Categories**: Kategorisasi gambar (produk, proses, tempat)
5. **Bulk Image Management**: Upload multiple images sekaligus
