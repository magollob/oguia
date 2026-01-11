"use client"

import { X, FileText, ExternalLink, Lock } from "lucide-react"
import { Card } from "@/components/ui/card"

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

interface PdfModalProps {
  content: ContentItem
  onClose: () => void
}

export function PdfModal({ content, onClose }: PdfModalProps) {
  const handlePdfClick = (pdf: PDF) => {
    if (pdf.available) {
      window.open(pdf.url, "_blank")
    }
  }

  const pdfCount = content.pdfs.length
  const availableCount = content.pdfs.filter((p) => p.available).length

  const getModalHeight = () => {
    if (pdfCount <= 2) return "auto"
    if (pdfCount <= 4) return "min-h-[60vh] max-h-[70vh]"
    return "min-h-[70vh] max-h-[85vh]"
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={onClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-md" />

      <Card
        className={`relative w-full max-w-lg bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden animate-scaleIn ${getModalHeight()}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-coral to-peach p-5 md:p-6 text-white relative">
          <div className="pr-14">
            <div className="space-y-1">
              <h3 className="text-xl md:text-2xl font-bold text-balance leading-tight">{content.title}</h3>
              <p className="text-white/90 text-xs md:text-sm">
                {availableCount} de {pdfCount} materiais disponíveis
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="absolute top-3 right-3 md:top-4 md:right-4 w-11 h-11 md:w-12 md:h-12 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-xl active:scale-95"
            aria-label="Fechar"
          >
            <X className="w-6 h-6 md:w-7 md:h-7 stroke-[2.5]" />
          </button>
        </div>

        <div className="p-4 md:p-6 space-y-3 overflow-y-auto" style={{ maxHeight: "calc(85vh - 100px)" }}>
          {content.pdfs.map((pdf, index) => (
            <button
              key={index}
              onClick={() => handlePdfClick(pdf)}
              className={`w-full group ${!pdf.available ? "cursor-not-allowed" : ""}`}
              disabled={!pdf.available}
            >
              <Card
                className={`p-4 md:p-5 transition-all duration-300 ${
                  pdf.available
                    ? "hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] border-warm-brown/10"
                    : "opacity-60 bg-gray-50 border-gray-200"
                }`}
              >
                <div className="flex items-center justify-between gap-3 md:gap-4">
                  <div className="flex items-center gap-3 md:gap-4 min-w-0 flex-1">
                    <div
                      className={`w-11 h-11 md:w-12 md:h-12 rounded-lg flex items-center justify-center shrink-0 ${
                        pdf.available ? "bg-coral/10 text-coral" : "bg-gray-200 text-gray-400"
                      }`}
                    >
                      {pdf.available ? (
                        <FileText className="w-5 h-5 md:w-6 md:h-6" />
                      ) : (
                        <Lock className="w-5 h-5 md:w-6 md:h-6" />
                      )}
                    </div>
                    <div className="flex flex-col items-start min-w-0 flex-1">
                      <span
                        className={`font-medium text-sm md:text-base text-left line-clamp-2 ${
                          pdf.available ? "text-warm-brown group-hover:text-coral transition-colors" : "text-gray-500"
                        }`}
                      >
                        {pdf.name}
                      </span>
                      {!pdf.available && <span className="text-xs text-gray-400 mt-0.5">Em breve</span>}
                    </div>
                  </div>
                  {pdf.available ? (
                    <ExternalLink className="w-5 h-5 text-warm-brown/40 group-hover:text-coral transition-colors shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-gray-300 shrink-0" />
                  )}
                </div>
              </Card>
            </button>
          ))}
        </div>
      </Card>
    </div>
  )
}
