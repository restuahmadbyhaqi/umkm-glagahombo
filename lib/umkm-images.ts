// Utility functions for managing UMKM images

export interface UMKMImage {
  id: string
  url: string
  alt: string
  type: 'main' | 'gallery' | 'product'
}

export interface UMKMImageConfig {
  umkmId: string
  mainImage?: string
  gallery?: string[]
  productImages?: { [productName: string]: string }
}

// Default image configurations for specific UMKM
export const defaultImageConfigs: UMKMImageConfig[] = [
  // Karanglo 1
  {
    umkmId: "umkm-k1-1",
    mainImage: "/k-1-9.png?height=200&width=300",
    gallery: [
      "/k-1-9.png?height=400&width=600",
    ]
  },
  {
    umkmId: "umkm-k1-2",
    mainImage: "/placeholder.svg?height=200&width=300",
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600"
    ]
  },
  {
    umkmId: "umkm-k1-3",
    mainImage: "/placeholder.svg?height=200&width=300",
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600"
    ]
  },
  {
    umkmId: "umkm-k1-9",
    mainImage: "/k-1-9.png?height=200&width=300",
    gallery: [
      "/k-1-9.png?height=400&width=600",
      "/k-1-9.png?height=400&width=600",
      "/k-1-9.png?height=400&width=600"
    ]
  },
  
  // Karanglo 2
  {
    umkmId: "umkm-k2-1",
    mainImage: "/placeholder.svg?height=200&width=300",
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600"
    ]
  },
  {
    umkmId: "umkm-k2-2",
    mainImage: "/placeholder.svg?height=200&width=300",
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600"
    ]
  },
  
  // Kemiri
  {
    umkmId: "umkm-km-1",
    mainImage: "/placeholder.svg?height=200&width=300",
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600"
    ]
  },
  {
    umkmId: "umkm-km-2",
    mainImage: "/placeholder.svg?height=200&width=300",
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600"
    ]
  },
  
  // Gumuk
  {
    umkmId: "umkm-gm-8",
    mainImage: "/placeholder.svg?height=200&width=300",
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600"
    ]
  },
  {
    umkmId: "umkm-gm-9",
    mainImage: "/placeholder.svg?height=200&width=300",
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600"
    ]
  },
  
  // Glagah
  {
    umkmId: "umkm-gl-3",
    mainImage: "/placeholder.svg?height=200&width=300",
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600"
    ]
  },
  {
    umkmId: "umkm-gl-4",
    mainImage: "/placeholder.svg?height=200&width=300",
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600"
    ]
  },
  
  // Kali Tengah
  {
    umkmId: "umkm-kt-1",
    mainImage: "/placeholder.svg?height=200&width=300",
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600"
    ]
  },
  {
    umkmId: "umkm-kt-2",
    mainImage: "/placeholder.svg?height=200&width=300",
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600"
    ]
  },
  
  // Sanggrahan
  {
    umkmId: "umkm-sg-1",
    mainImage: "/placeholder.svg?height=200&width=300",
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600"
    ]
  },
  {
    umkmId: "umkm-sg-2",
    mainImage: "/placeholder.svg?height=200&width=300",
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600"
    ]
  }
]

// Function to get image configuration for a specific UMKM
export function getUMKMImageConfig(umkmId: string): UMKMImageConfig | undefined {
  return defaultImageConfigs.find(config => config.umkmId === umkmId)
}

// Function to get main image for UMKM
export function getUMKMMainImage(umkmId: string, fallbackQuery: string): string {
  const config = getUMKMImageConfig(umkmId)
  if (config?.mainImage) {
    return config.mainImage
  }
  return `/placeholder.svg?height=200&width=300&query=${fallbackQuery}`
}

// Function to get gallery images for UMKM
export function getUMKMGallery(umkmId: string): string[] {
  const config = getUMKMImageConfig(umkmId)
  return config?.gallery || []
}

// Function to generate specific image query based on UMKM details
export function generateImageQuery(kategori: string, nama: string, pemilik: string, specific?: string): string {
  const namaLower = nama.toLowerCase()
  const kategoriLower = kategori.toLowerCase()
  
  if (specific) return specific
  
  // Very specific queries based on business names
  const specificQueries: { [key: string]: string } = {
    "produksi tempe bu kasinem": "Indonesian woman Bu Kasinem making fresh tempe soybean cake traditional kitchen morning light",
    "toko pakan anugrah": "Indonesian animal feed store Anugrah bags chicken cattle feed vitamin supplements",
    "makanan basah sri wahyuni": "Indonesian traditional wet cakes Sri Wahyuni colorful kue basah snacks display",
    "tina rumah jahit": "Indonesian woman Tina sewing machine tailor shop uniforms professional",
    "warung bu sarmi": "Indonesian traditional warung Bu Sarmi gudeg soto ayam 1997 legendary restaurant",
    "getuk talas bu murni": "Indonesian getuk talas Bu Murni purple taro cake traditional sweet dessert",
    "agen bri link ibu betty": "Indonesian BRI LINK banking agent Betty professional service counter modern technology",
    "pabrik tahu sumber roso": "Indonesian large tofu factory Sumber Roso white fresh tofu production industrial",
    "jenang blendung muslimah": "Indonesian jenang blendung Muslimah traditional sweet dessert brown sugar authentic",
    "cilok pak fauzi": "Indonesian cilok Pak Fauzi street food cart bakso bakar siomay evening",
    "warung bu rohayah": "Indonesian legendary warung Bu Rohayah 50 years traditional cooking elderly woman",
    "kerajinan kayu pak supriyadi": "Indonesian wood craft Pak Supriyadi furniture carpentry workshop tools quality",
    "budidaya ikan lele kali tengah": "Indonesian catfish aquaculture pond Kali Tengah modern farming system",
    "wisata sungai kali tengah": "Indonesian river tourism Kali Tengah beautiful natural scenery boat peaceful",
    "produksi potil bu siti khotijah": "Indonesian traditional potil Bu Siti Khotijah authentic recipe snack heritage",
    "kerajinan anyaman bu sumirah": "Indonesian bamboo weaving Bu Sumirah anyaman traditional handicraft baskets"
  }
  
  const key = namaLower.replace(/\s+/g, " ").trim()
  if (specificQueries[key]) {
    return specificQueries[key]
  }
  
  // Fallback to category-based queries
  const categoryQueries: { [key: string]: string } = {
    "kuliner": "Indonesian traditional food restaurant authentic cuisine delicious",
    "kerajinan": "Indonesian handicraft traditional craft workshop artisan quality",
    "jasa": "Indonesian small business service professional traditional community",
    "retail": "Indonesian traditional grocery store warung kelontong daily needs",
    "peternakan": "Indonesian livestock dairy farm fresh milk cattle quality",
    "perikanan": "Indonesian fish farming aquaculture pond system modern",
    "wisata": "Indonesian village tourism natural beautiful scenery peaceful"
  }
  
  return categoryQueries[kategoriLower] || "Indonesian small business traditional village community"
}
