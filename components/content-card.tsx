"use client"

import Image from "next/image"
import { Card } from "@/components/ui/card"
import { FileText } from "lucide-react"

type PDF = {
  name: string
  url: string
  available: boolean // added available flag
}

type ContentItem = {
  id: string
  title: string
  image: string
  pdfs: PDF[]
}

interface ContentCardProps {
  item: ContentItem
  onClick: () => void
  index: number
}

export function ContentCard({ item, onClick, index }: ContentCardProps) {
  const availableCount = item.pdfs.filter((p) => p.available).length
  const totalCount = item.pdfs.length

  return (
    <Card
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl md:rounded-3xl cursor-pointer border-0 shadow-lg hover:shadow-2xl transition-all duration-500 animate-slideUp active:scale-[0.98]"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden">
        {/* Image */}
        <Image
          src={item.image || "/placeholder.svg"}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

        {/* Glow Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-coral/10 blur-xl" />
        </div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6 z-10">
          <div className="space-y-2 md:space-y-3 transform transition-transform duration-300 group-hover:translate-y-[-8px]">
            <h3 className="text-xl md:text-2xl font-bold text-white text-balance drop-shadow-lg leading-tight">
              {item.title}
            </h3>

            <div className="flex items-center gap-2 text-white/90">
              <FileText className="w-4 h-4 md:w-5 md:h-5" />
              <span className="text-sm md:text-base font-medium">
                {availableCount} de {totalCount} {totalCount === 1 ? "Material" : "Materiais"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
