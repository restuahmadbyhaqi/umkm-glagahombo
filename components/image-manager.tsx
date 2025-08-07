"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Camera, Upload, X, Plus } from 'lucide-react'

interface ImageManagerProps {
  umkmId: string
  currentImages: string[]
  onImagesChange: (images: string[]) => void
}

export default function ImageManager({ umkmId, currentImages, onImagesChange }: ImageManagerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [newImageUrl, setNewImageUrl] = useState("")
  const [images, setImages] = useState<string[]>(currentImages)

  const addImage = () => {
    if (newImageUrl.trim()) {
      const updatedImages = [...images, newImageUrl.trim()]
      setImages(updatedImages)
      onImagesChange(updatedImages)
      setNewImageUrl("")
    }
  }

  const removeImage = (index: number) => {
    const updatedImages = images.filter((_, i) => i !== index)
    setImages(updatedImages)
    onImagesChange(updatedImages)
  }

  const generateImageUrl = (query: string) => {
    return `/placeholder.svg?height=400&width=600&query=${encodeURIComponent(query)}`
  }

  const predefinedQueries = [
    "Indonesian traditional food cooking process",
    "Indonesian business owner working professionally",
    "Indonesian product display high quality",
    "Indonesian traditional craft making process",
    "Indonesian fresh ingredients preparation",
    "Indonesian business interior modern clean",
    "Indonesian customer service friendly professional",
    "Indonesian traditional tools equipment"
  ]

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="flex items-center gap-2">
          <Camera className="w-4 h-4" />
          Kelola Gambar ({images.length})
        </Button>
      </DialogTrigger>
      
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Kelola Gambar UMKM</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Current Images */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Gambar Saat Ini</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {images.map((img, index) => (
                <Card key={index} className="relative">
                  <CardContent className="p-2">
                    <div className="relative h-32 rounded-lg overflow-hidden">
                      <Image
                        src={img || "/placeholder.svg"}
                        alt={`Gambar ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                      <button
                        onClick={() => removeImage(index)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {/* Add New Image Card */}
              <Card className="border-dashed border-2 border-gray-300">
                <CardContent className="p-2 h-full flex items-center justify-center">
                  <div className="text-center">
                    <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">Tambah Gambar</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
          
          {/* Add New Image */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Tambah Gambar Baru</h3>
            
            {/* Manual URL Input */}
            <div className="space-y-2">
              <Label htmlFor="imageUrl">URL Gambar</Label>
              <div className="flex gap-2">
                <Input
                  id="imageUrl"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="Masukkan URL gambar atau query untuk generate"
                />
                <Button onClick={addImage}>
                  <Upload className="w-4 h-4 mr-2" />
                  Tambah
                </Button>
              </div>
            </div>
            
            {/* Predefined Queries */}
            <div>
              <Label>Template Gambar</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                {predefinedQueries.map((query, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const url = generateImageUrl(query)
                      const updatedImages = [...images, url]
                      setImages(updatedImages)
                      onImagesChange(updatedImages)
                    }}
                    className="text-left justify-start h-auto p-2"
                  >
                    <div>
                      <p className="text-xs font-medium">{query}</p>
                    </div>
                  </Button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Preview Generated Image */}
          {newImageUrl && newImageUrl.includes('placeholder.svg') && (
            <div>
              <Label>Preview</Label>
              <div className="relative h-32 w-48 rounded-lg overflow-hidden border">
                <Image
                  src={newImageUrl || "/placeholder.svg"}
                  alt="Preview"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>
        
        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Tutup
          </Button>
          <Button onClick={() => setIsOpen(false)}>
            Simpan Perubahan
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
