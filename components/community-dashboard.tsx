"use client"

import { useState } from "react"
import { ContentCard } from "@/components/content-card"
import { PdfModal } from "@/components/pdf-modal"
import { MobileSidebar } from "@/components/mobile-sidebar"
import { LockedTimelineSection } from "@/components/locked-timeline-section"
import Image from "next/image"

type PDF = {
  name: string
  url: string
  available: boolean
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

const BASE_URL = "https://guiadagestante.site"

const contentData: ContentItem[] = [
  {
    id: "guia-completo",
    title: "O Guia da Gestante",
    image: "/images/banner1.jpeg",
    pdfs: [
      { name: "Guia Completo da Gestante", url: `${BASE_URL}/guiadagestante1.pdf`, available: true },
      { name: "Manual de Bem-Estar", url: `${BASE_URL}/manual-bem-estar.pdf`, available: false },
      { name: "Semana a Semana", url: `${BASE_URL}/semana-a-semana.pdf`, available: false },
    ],
  },
  {
    id: "alimentacao",
    title: "Alimentação na Gestação",
    image: "/images/banner2.jpeg",
    pdfs: [
      { name: "Nutrição Segura e Equilibrada", url: `${BASE_URL}/alimentacaonagestacao1.pdf`, available: true },
      { name: "Receitas para Gestantes", url: `${BASE_URL}/receitas-gestantes.pdf`, available: false },
      { name: "Guia de Suplementação", url: `${BASE_URL}/suplementacao.pdf`, available: false },
    ],
  },
  {
    id: "exercicios",
    title: "Exercícios Seguros para Gestantes",
    image: "/images/banner3.jpeg",
    pdfs: [
      { name: "Movimento e Bem-estar", url: `${BASE_URL}/Guiadeexercicios1.pdf`, available: true },
      { name: "Yoga para Gestantes", url: `${BASE_URL}/yoga-gestantes.pdf`, available: false },
      { name: "Exercícios de Respiração", url: `${BASE_URL}/respiracao.pdf`, available: false },
    ],
  },
  {
    id: "saude-mental",
    title: "Saúde Mental Materna",
    image: "/images/banner4.jpeg",
    pdfs: [
      { name: "Acolhimento e Equilíbrio", url: `${BASE_URL}/saudemental1.pdf`, available: true },
      { name: "Exercícios de Mindfulness", url: `${BASE_URL}/mindfulness-gestante.pdf`, available: false },
      { name: "Apoio Emocional", url: `${BASE_URL}/apoio-emocional.pdf`, available: false },
    ],
  },
]

const timelineData: TimelineMonth[] = [
  {
    id: "mes-1",
    month: 1,
    weeks: "1 a 4 semanas",
    emoji: "🤰",
    pdfs: [
      { name: "Descobrindo a Gravidez", url: `${BASE_URL}/mes-1-descoberta.pdf`, available: false },
      { name: "Primeiros Sintomas", url: `${BASE_URL}/mes-1-sintomas.pdf`, available: false },
      { name: "O que Esperar", url: `${BASE_URL}/mes-1-expectativas.pdf`, available: false },
    ],
  },
  {
    id: "mes-2",
    month: 2,
    weeks: "5 a 8 semanas",
    emoji: "🤰",
    pdfs: [
      { name: "Desenvolvimento do Bebê", url: `${BASE_URL}/mes-2-desenvolvimento.pdf`, available: false },
      { name: "Náuseas e Cuidados", url: `${BASE_URL}/mes-2-nauseas.pdf`, available: false },
      { name: "Primeira Consulta", url: `${BASE_URL}/mes-2-consulta.pdf`, available: false },
    ],
  },
  {
    id: "mes-3",
    month: 3,
    weeks: "9 a 12 semanas",
    emoji: "🤰",
    pdfs: [
      { name: "Fim do Primeiro Trimestre", url: `${BASE_URL}/mes-3-trimestre.pdf`, available: false },
      { name: "Exames Importantes", url: `${BASE_URL}/mes-3-exames.pdf`, available: false },
      { name: "Mudanças no Corpo", url: `${BASE_URL}/mes-3-mudancas.pdf`, available: false },
    ],
  },
  {
    id: "mes-4",
    month: 4,
    weeks: "13 a 16 semanas",
    emoji: "🤰",
    pdfs: [
      { name: "Segundo Trimestre", url: `${BASE_URL}/mes-4-segundo-trimestre.pdf`, available: false },
      { name: "Energia Renovada", url: `${BASE_URL}/mes-4-energia.pdf`, available: false },
      { name: "Ultrassom Morfológico", url: `${BASE_URL}/mes-4-ultrassom.pdf`, available: false },
    ],
  },
  {
    id: "mes-5",
    month: 5,
    weeks: "17 a 20 semanas",
    emoji: "🤰",
    pdfs: [
      { name: "Primeiros Movimentos", url: `${BASE_URL}/mes-5-movimentos.pdf`, available: false },
      { name: "Descobrindo o Sexo", url: `${BASE_URL}/mes-5-sexo-bebe.pdf`, available: false },
      { name: "Alimentação Adequada", url: `${BASE_URL}/mes-5-alimentacao.pdf`, available: false },
    ],
  },
  {
    id: "mes-6",
    month: 6,
    weeks: "21 a 24 semanas",
    emoji: "🤰",
    pdfs: [
      { name: "Crescimento Acelerado", url: `${BASE_URL}/mes-6-crescimento.pdf`, available: false },
      { name: "Preparando o Quarto", url: `${BASE_URL}/mes-6-quarto-bebe.pdf`, available: false },
      { name: "Exercícios Recomendados", url: `${BASE_URL}/mes-6-exercicios.pdf`, available: false },
    ],
  },
  {
    id: "mes-7",
    month: 7,
    weeks: "25 a 28 semanas",
    emoji: "🤰",
    pdfs: [
      { name: "Terceiro Trimestre", url: `${BASE_URL}/mes-7-terceiro-trimestre.pdf`, available: false },
      { name: "Teste de Glicose", url: `${BASE_URL}/mes-7-glicose.pdf`, available: false },
      { name: "Preparação para o Parto", url: `${BASE_URL}/mes-7-preparacao.pdf`, available: false },
    ],
  },
  {
    id: "mes-8",
    month: 8,
    weeks: "29 a 32 semanas",
    emoji: "🤰",
    pdfs: [
      { name: "Reta Final", url: `${BASE_URL}/mes-8-reta-final.pdf`, available: false },
      { name: "Mala da Maternidade", url: `${BASE_URL}/mes-8-mala.pdf`, available: false },
      { name: "Sinais de Trabalho de Parto", url: `${BASE_URL}/mes-8-sinais.pdf`, available: false },
    ],
  },
  {
    id: "mes-9",
    month: 9,
    weeks: "33 a 36 semanas",
    emoji: "🤰",
    pdfs: [
      { name: "Bebê Encaixado", url: `${BASE_URL}/mes-9-encaixe.pdf`, available: false },
      { name: "Contrações de Treinamento", url: `${BASE_URL}/mes-9-contracoes.pdf`, available: false },
      { name: "Plano de Parto", url: `${BASE_URL}/mes-9-plano-parto.pdf`, available: false },
    ],
  },
  {
    id: "mes-10",
    month: 10,
    weeks: "37 a 40 semanas",
    emoji: "🤰",
    pdfs: [
      { name: "Hora do Parto", url: `${BASE_URL}/mes-10-parto.pdf`, available: false },
      { name: "Pós-Parto Imediato", url: `${BASE_URL}/mes-10-pos-parto.pdf`, available: false },
      { name: "Primeiros Cuidados", url: `${BASE_URL}/mes-10-cuidados.pdf`, available: false },
    ],
  },
]

export function CommunityDashboard() {
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null)

  const handleCardClick = (item: ContentItem) => {
    setSelectedContent(item)
  }

  const handlePdfClick = (pdf: PDF) => {
    if (pdf.available) {
      window.open(pdf.url, "_blank")
    }
  }

  return (
    <div className="min-h-screen bg-cream-50">
      <MobileSidebar contentData={contentData} timelineData={timelineData} onPdfClick={handlePdfClick} />

      {/* Full-width welcome banner at top */}
      <section className="w-full">
        <div className="relative w-full">
          <Image
            src="/images/headline.jpeg"
            alt="Seja Bem-vinda"
            width={1920}
            height={600}
            className="w-full h-auto"
            priority
          />
        </div>
      </section>

      {/* Content Grid - Mobile optimized */}
      <section className="container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-6xl mx-auto space-y-6 md:space-y-8">
          <div className="text-center space-y-2 md:space-y-3">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-warm-brown text-balance leading-tight">
              Explore Nossos Conteúdos
            </h2>
            <p className="text-base md:text-lg text-warm-brown/70 text-pretty px-4">
              Clique em cada banner para acessar os materiais exclusivos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
            {contentData.map((item, index) => (
              <ContentCard key={item.id} item={item} onClick={() => handleCardClick(item)} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Pregnancy Timeline Section */}
      <section className="container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-6xl mx-auto">
          <LockedTimelineSection />
        </div>
      </section>

      {/* PDF Modal */}
      {selectedContent && <PdfModal content={selectedContent} onClose={() => setSelectedContent(null)} />}
    </div>
  )
}
