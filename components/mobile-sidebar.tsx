"use client"

import { useState } from "react"
import { X, ChevronRight, ChevronDown, Menu, FileText, Lock } from "lucide-react"
import { useCountdownTimer } from "@/hooks/use-countdown-timer"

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

type TimelineMonth = {
  id: string
  month: number
  weeks: string
  emoji: string
  pdfs: PDF[]
}

type MobileSidebarProps = {
  contentData: ContentItem[]
  timelineData: TimelineMonth[]
  onPdfClick: (pdf: PDF) => void
}

export function MobileSidebar({ contentData, timelineData, onPdfClick }: MobileSidebarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [expandedSections, setExpandedSections] = useState<string[]>([])
  const timeRemaining = useCountdownTimer()

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId],
    )
  }

  return (
    <>
      {/* Menu Button - Fixed top left */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 left-4 z-40 p-3 rounded-full shadow-lg hover:bg-coral-500 transition-colors bg-popover-foreground text-background"
        aria-label="Abrir menu"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-[#F5EBE0]/95 backdrop-blur-md shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[#E8D5C4]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-coral-300 to-peach-300 rounded-full flex items-center justify-center shadow-sm">
                <span className="text-lg">📚</span>
              </div>
              <h2 className="text-lg font-semibold text-[#6B5A4A]">Guia da Gestante</h2>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-[#E8D5C4]/50 rounded-lg transition-colors"
              aria-label="Fechar menu"
            >
              <X className="w-5 h-5 text-[#6B5A4A]" />
            </button>
          </div>

          {/* Content Sections */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-[#6B5A4A]/60 uppercase tracking-wide px-3">Conteúdos</h3>
              {contentData.map((section) => {
                const isExpanded = expandedSections.includes(section.id)
                const availableCount = section.pdfs.filter((p) => p.available).length

                return (
                  <div key={section.id} className="space-y-1">
                    {/* Section Header */}
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-[#E8D5C4]/70 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-coral-500 text-lg font-semibold">#</span>
                        <div className="text-left">
                          <span className="text-sm font-semibold text-[#6B5A4A] block">{section.title}</span>
                          <span className="text-xs text-[#6B5A4A]/60">{availableCount} disponível</span>
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-[#6B5A4A]/70" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-[#6B5A4A]/70" />
                      )}
                    </button>

                    {/* PDFs List */}
                    {isExpanded && (
                      <div className="ml-6 space-y-1 animate-in slide-in-from-top-2">
                        {section.pdfs.map((pdf, index) => (
                          <button
                            key={index}
                            onClick={() => {
                              if (pdf.available) {
                                onPdfClick(pdf)
                                setIsOpen(false)
                              }
                            }}
                            disabled={!pdf.available}
                            className={`w-full flex items-center gap-3 p-2 pl-4 rounded-lg transition-colors group text-left ${
                              pdf.available ? "hover:bg-mint-100/70 cursor-pointer" : "opacity-50 cursor-not-allowed"
                            }`}
                          >
                            {pdf.available ? (
                              <FileText className="w-4 h-4 text-coral-400 flex-shrink-0" />
                            ) : (
                              <Lock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            )}
                            <div className="flex flex-col">
                              <span
                                className={`text-sm font-medium ${
                                  pdf.available ? "text-[#6B5A4A]/90 group-hover:text-[#6B5A4A]" : "text-gray-400"
                                }`}
                              >
                                {pdf.name}
                              </span>
                              {!pdf.available && <span className="text-xs text-gray-400">Em breve</span>}
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="space-y-2 border-t border-[#E8D5C4] pt-4">
              <div className="flex items-center justify-between px-3">
                <h3 className="text-xs font-bold text-[#6B5A4A]/60 uppercase tracking-wide">Mês a Mês</h3>
                <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-coral-50/80 border border-coral-200/50">
                  <div className="w-1.5 h-1.5 rounded-full bg-coral-500 animate-pulse" />
                  <span className="text-xs font-semibold text-coral-600">
                    {timeRemaining.days}d {timeRemaining.hours}h {timeRemaining.minutes}m
                  </span>
                </div>
              </div>
              {timelineData.map((month) => {
                return (
                  <div key={month.id} className="space-y-1">
                    {/* Month Header */}
                    <div className="w-full flex items-center justify-between p-3 rounded-lg bg-[#E8D5C4]/30 opacity-60 cursor-not-allowed">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{month.emoji}</span>
                        <div className="text-left">
                          <span className="text-sm font-semibold text-[#6B5A4A] block">{month.month}º mês</span>
                          <span className="text-xs text-[#6B5A4A]/60">{month.weeks}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#6B5A4A]/40" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-[#E8D5C4]">
            <p className="text-xs text-center text-[#6B5A4A]/70 font-medium">Sua jornada leve e informada</p>
          </div>
        </div>
      </div>
    </>
  )
}
