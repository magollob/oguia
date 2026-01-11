"use client"

import { Lock } from "lucide-react"
import Image from "next/image"
import { useCountdownTimer } from "@/hooks/use-countdown-timer"

export function LockedTimelineSection() {
  const timeRemaining = useCountdownTimer()

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center py-12 md:py-16">
      {/* Background Image - Full Width */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/images/embreve1.jpg"
          alt="Linha do tempo da gestação mês a mês"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="relative z-10 w-full max-w-xl mx-auto px-4">
        <div className="space-y-6">
          {/* Lock Icon */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-coral-400/30 rounded-full blur-xl animate-pulse" />
              <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#f5ebe5]/80 backdrop-blur-md flex items-center justify-center shadow-2xl border border-warm-brown/20">
                <Lock className="w-8 h-8 md:w-10 md:h-10 text-coral-600" />
              </div>
            </div>
          </div>

          <div className="space-y-4 text-center bg-[#f5ebe5]/75 backdrop-blur-lg rounded-3xl p-6 md:p-10 shadow-2xl border border-warm-brown/20">
            {/* Logo Section */}
            <div className="flex justify-center mb-6">
              
            </div>

            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-coral-600 via-warm-brown to-coral-700 bg-clip-text text-balance leading-tight text-foreground">
              Acompanhe sua Gestação Semana a Semana
            </h3>
            <p className="text-warm-brown/90 text-pretty leading-relaxed text-2xl">
              Em breve você terá acesso a conteúdos exclusivos organizados por mês e semanas de gestação, incluindo
              checklists, listas de exames, PDFs informativos e muito mais.
            </p>

            {/* Month badges */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].slice(0, 6).map((month) => (
                <div
                  key={month}
                  className="px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/80 backdrop-blur-sm border border-coral-200 shadow-sm"
                >
                  <span className="text-sm md:text-base font-medium text-warm-brown">Mês {month}</span>
                </div>
              ))}
              <div className="px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/80 backdrop-blur-sm border border-coral-200 shadow-sm">
                <span className="text-sm md:text-base font-medium text-warm-brown">...</span>
              </div>
            </div>

            <div className="pt-2">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 md:px-6 md:py-3 rounded-full bg-[#f5ebe5]/90 backdrop-blur-sm shadow-lg border border-warm-brown/30">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-coral-500 animate-pulse" />
                  <span className="text-sm md:text-base font-medium text-warm-brown/80">Disponível em</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/60">
                    <span className="text-lg md:text-xl font-bold text-coral-600">{timeRemaining.days}</span>
                    <span className="text-xs md:text-sm font-medium text-warm-brown/70">d</span>
                  </div>
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/60">
                    <span className="text-lg md:text-xl font-bold text-coral-600">{timeRemaining.hours}</span>
                    <span className="text-xs md:text-sm font-medium text-warm-brown/70">h</span>
                  </div>
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/60">
                    <span className="text-lg md:text-xl font-bold text-coral-600">{timeRemaining.minutes}</span>
                    <span className="text-xs md:text-sm font-medium text-warm-brown/70">m</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
