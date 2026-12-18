"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useState, useEffect } from "react"

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5500999999999"
const WHATSAPP_DISPLAY = process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "(00) 99999-9999"
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contato@exemplo.com"
const INSTAGRAM_HANDLE = process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "@ec_filmes"
const INSTAGRAM_URL = process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/ec_filmes"
const PROFILE_IMAGE = process.env.NEXT_PUBLIC_PROFILE_IMAGE || "/placeholder.svg"
const PROMO_VIDEO_URL = process.env.NEXT_PUBLIC_PROMO_VIDEO_URL || ""

export default function FilmProductionPage() {
  const [showModal, setShowModal] = useState(false)
  const [name, setName] = useState("")
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme === "dark") {
      setIsDarkMode(true)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("theme", isDarkMode ? "dark" : "light")
  }, [isDarkMode])

  useEffect(() => {
    if (!isDarkMode) return

    const particles: Array<{
      element: HTMLElement
      x: number
      y: number
      vx: number
      vy: number
      baseVx: number
      baseVy: number
    }> = []
    const particleCount = 40
    let mouseX = 0
    let mouseY = 0
    let animationId: number

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    document.addEventListener("mousemove", handleMouseMove)

    const createParticle = () => {
      const particle = document.createElement("div")
      particle.className = "particle"
      particle.style.cssText = `
        position: fixed;
        width: ${Math.random() * 3 + 2}px;
        height: ${Math.random() * 3 + 2}px;
        background: #fbbf24;
        border-radius: 50%;
        pointer-events: none;
        z-index: 1;
        box-shadow: 0 0 ${Math.random() * 8 + 4}px #fbbf24;
        opacity: ${Math.random() * 0.7 + 0.3};
      `

      const x = Math.random() * window.innerWidth
      const y = Math.random() * window.innerHeight
      const baseVx = (Math.random() - 0.5) * 3
      const baseVy = (Math.random() - 0.5) * 3

      particle.style.left = x + "px"
      particle.style.top = y + "px"

      document.body.appendChild(particle)

      particles.push({
        element: particle,
        x,
        y,
        vx: baseVx,
        vy: baseVy,
        baseVx,
        baseVy,
      })
    }

    const animate = () => {
      particles.forEach((particle) => {
        // Always apply base movement
        particle.vx = particle.baseVx
        particle.vy = particle.baseVy

        // Calculate mouse repulsion
        const dx = particle.x - mouseX
        const dy = particle.y - mouseY
        const distance = Math.sqrt(dx * dx + dy * dy)
        const repulsionRadius = 120

        if (distance < repulsionRadius && distance > 0) {
          const force = ((repulsionRadius - distance) / repulsionRadius) * 6
          particle.vx += (dx / distance) * force
          particle.vy += (dy / distance) * force
        }

        // Update position
        particle.x += particle.vx
        particle.y += particle.vy

        // Wrap around screen edges
        if (particle.x > window.innerWidth + 10) particle.x = -10
        if (particle.x < -10) particle.x = window.innerWidth + 10
        if (particle.y > window.innerHeight + 10) particle.y = -10
        if (particle.y < -10) particle.y = window.innerHeight + 10

        // Apply position to DOM
        particle.element.style.left = particle.x + "px"
        particle.element.style.top = particle.y + "px"

        // Random opacity flicker
        if (Math.random() < 0.005) {
          particle.element.style.opacity = String(Math.random() * 0.5 + 0.4)
        }

        // Occasionally change base direction slightly
        if (Math.random() < 0.002) {
          particle.baseVx += (Math.random() - 0.5) * 0.5
          particle.baseVy += (Math.random() - 0.5) * 0.5
          // Limit base velocity
          particle.baseVx = Math.max(-3, Math.min(3, particle.baseVx))
          particle.baseVy = Math.max(-3, Math.min(3, particle.baseVy))
        }
      })

      animationId = requestAnimationFrame(animate)
    }

    // Create particles with staggered timing
    for (let i = 0; i < particleCount; i++) {
      setTimeout(() => createParticle(), i * 30)
    }

    animate()

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(animationId)
      particles.forEach((particle) => {
        if (particle.element.parentNode) {
          particle.element.parentNode.removeChild(particle.element)
        }
      })
    }
  }, [isDarkMode])

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim()) {
      const message = `Olá! Meu nome é ${name}. Gostaria de saber mais sobre a consultoria de treinamento de equipes de vendas da EC Filmes. Poderia me fornecer informações sobre como vocês podem capacitar minha equipe comercial?`
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, "_blank")
      setShowModal(false)
      setName("")
    }
  }

  const handleConsultancyContact = () => {
    const message = `Olá! Gostaria de solicitar uma consultoria. Poderia me enviar mais informações sobre os programas disponíveis?`
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  const teamMembers = [
    {
      name: "Consultor",
      title: "Consultoria & Produção Audiovisual",
      description:
        "Transformo a comunicação da sua empresa em resultados reais. Meu trabalho une estratégia de marketing, treinamento de equipes de vendas e produção audiovisual profissional, criando soluções que fortalecem marcas, aumentam autoridade e geram crescimento sustentável. Cada projeto é desenvolvido de forma personalizada, para que sua empresa tenha mais presença, mais impacto e mais vendas.",
      image: PROFILE_IMAGE,
    },
    {
      name: "Consultoria",
      title: "Consultoria de marketing empresarial.",
      description:
        "A consultoria empresarial é um processo estratégico que ajuda empresas a identificar oportunidades, corrigir falhas e potencializar resultados. O objetivo é trazer uma visão externa e especializada, capaz de alinhar gestão, marketing e vendas para que o negócio cresça de forma estruturada. Na prática, a consultoria vai além do planejamento: envolve análise do mercado, definição de estratégias, organização de processos internos e treinamento de equipes, garantindo que a empresa esteja preparada para gerar resultados consistentes. Com um olhar estratégico e personalizado, cada empresa recebe um plano de ação sob medida, voltado para fortalecer sua marca, melhorar a performance da equipe e aumentar a lucratividade.",
      image: null,
      isConsultancy: true,
    },
    {
      name: "Vídeos",
      title: "EC Filmes - Excelência Audiovisual",
      description:
        "Os vídeos são hoje a forma mais poderosa de comunicar, engajar e vender. Eles aproximam a marca do público, transmitem credibilidade e transformam mensagens em experiências que geram impacto real. Como filmmaker profissional, produzo vídeos estratégicos para empresas que desejam se destacar no mercado. Cada produção é pensada para fortalecer a identidade da marca, atrair clientes e aumentar a autoridade no digital. Dos institucionais aos promocionais, passando por reels e campanhas específicas, cada conteúdo audiovisual é planejado para conectar sua empresa às pessoas certas e transformar atenção em resultados.",
      image: null,
      isService: true,
    },
    {
      name: "Contatos & Redes Sociais",
      title: "Conecte-se Conosco",
      description:
        "Entre em contato para orçamentos e parcerias. Siga nossas redes sociais para acompanhar nossos projetos mais recentes e bastidores exclusivos.",
      image: null,
      isContact: true,
    },
  ]

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
  }

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center p-6 transition-colors duration-300 ${
        isDarkMode
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-black"
          : "bg-gradient-to-br from-stone-100 via-stone-50 to-gray-100"
      }`}
    >
      <button
        onClick={toggleTheme}
        className={`fixed top-4 left-4 p-2 rounded-full transition-colors duration-200 z-10 ${
          isDarkMode
            ? "bg-gray-800/80 hover:bg-gray-700/80 text-gray-300"
            : "bg-gray-100/80 hover:bg-gray-200/80 text-gray-600"
        }`}
        aria-label="Toggle theme"
      >
        {isDarkMode ? "☼" : "☾"}
      </button>

      <div className="max-w-4xl w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center items-center mb-4">
            <img
              src="/ec-filmes-logo-final.png"
              alt="EC Filmes Logo"
              className="w-16 h-16 object-contain rounded-full"
            />
          </div>
          <h1 className={`text-3xl font-bold leading-tight ${isDarkMode ? "text-white" : "text-black"}`}>EC Filmes</h1>
          <p className={`text-sm leading-relaxed ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>
            Estratégia de marketing para alavancar os seus negócios
          </p>
        </div>

        {/* Team Cards */}
        <div className="space-y-6">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className={`backdrop-blur-sm p-8 rounded-lg shadow-md border transition-colors duration-300 w-full overflow-hidden ${
                isDarkMode ? "bg-gray-800/90 border-gray-700" : "bg-white/90 border-gray-200"
              }`}
            >
              {member.isService ? (
                <div className="space-y-4 text-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className="space-y-2">
                      <h3 className={`font-bold text-lg leading-tight ${isDarkMode ? "text-white" : "text-black"}`}>
                        {member.name}
                      </h3>
                      <p className={`font-medium text-sm ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                        {member.title}
                      </p>
                      <p
                        className={`text-sm leading-relaxed break-words ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
                      >
                        {member.description}
                      </p>
                    </div>
                  </div>
                  {PROMO_VIDEO_URL && (
                    <div className="w-full flex justify-center">
                      <video controls className="w-full max-w-md h-48 object-cover rounded-lg">
                        <source src={PROMO_VIDEO_URL} type="video/mp4" />
                        Seu navegador não suporta o elemento de vídeo.
                      </video>
                    </div>
                  )}
                </div>
              ) : member.isContact ? (
                <div className="space-y-4 text-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className="space-y-2">
                      <h3 className={`font-bold text-lg leading-tight ${isDarkMode ? "text-white" : "text-black"}`}>
                        {member.name}
                      </h3>
                      <p className={`font-medium text-sm ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                        {member.title}
                      </p>
                      <p
                        className={`text-sm leading-relaxed break-words ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
                      >
                        {member.description}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      <div className="grid grid-cols-2 gap-4 max-w-md">
                        <a
                          href={`mailto:${CONTACT_EMAIL}`}
                          className={`flex flex-col items-center space-y-2 p-3 rounded-lg transition-colors ${
                            isDarkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-50 hover:bg-gray-100"
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              isDarkMode ? "bg-gray-600" : "bg-black"
                            }`}
                          >
                            <span className="text-white text-sm font-bold">@</span>
                          </div>
                          <span
                            className={`text-xs text-center break-all ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                          >
                            {CONTACT_EMAIL}
                          </span>
                        </a>
                        <a
                          href={`https://wa.me/${WHATSAPP_NUMBER}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex flex-col items-center space-y-2 p-3 rounded-lg transition-colors ${
                            isDarkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-50 hover:bg-gray-100"
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              isDarkMode ? "bg-gray-600" : "bg-black"
                            }`}
                          >
                            <span className="text-white text-sm font-bold">📱</span>
                          </div>
                          <span className={`text-xs text-center ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                            {WHATSAPP_DISPLAY}
                          </span>
                        </a>
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex flex-col items-center space-y-2 p-3 rounded-lg transition-colors w-32 ${
                          isDarkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-50 hover:bg-gray-100"
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            isDarkMode ? "bg-gray-600" : "bg-black"
                          }`}
                        >
                          <span className="text-white text-sm font-bold">IG</span>
                        </div>
                        <span className={`text-xs text-center ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                          {INSTAGRAM_HANDLE}
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              ) : member.isConsultancy ? (
                <div className="space-y-4 text-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className="space-y-2">
                      <h3 className={`font-bold text-lg leading-tight ${isDarkMode ? "text-white" : "text-black"}`}>
                        {member.name}
                      </h3>
                      <p className={`font-medium text-sm ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                        {member.title}
                      </p>
                      <p
                        className={`text-sm leading-relaxed break-words ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
                      >
                        {member.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <button
                      onClick={handleConsultancyContact}
                      className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                        isDarkMode
                          ? "bg-gradient-to-r from-gray-700 to-gray-600 text-white hover:from-gray-600 hover:to-gray-500"
                          : "bg-gradient-to-r from-black to-gray-800 text-white hover:from-gray-800 hover:to-gray-900"
                      }`}
                    >
                      🎯 Solicite sua Consultoria
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className={`w-16 h-16 rounded-full object-cover border-2 ${
                        isDarkMode ? "border-gray-600" : "border-gray-300"
                      }`}
                    />
                  </div>
                  <div className="flex-1 space-y-2 min-w-0">
                    <h3 className={`font-bold text-lg leading-tight ${isDarkMode ? "text-white" : "text-black"}`}>
                      {member.name}
                    </h3>
                    <p className={`font-medium text-sm ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                      {member.title}
                    </p>
                    <p
                      className={`text-sm leading-relaxed break-words ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
                    >
                      {member.description}
                    </p>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center pt-4 space-y-4">
          <Button
            onClick={() => setShowModal(true)}
            className={`font-semibold px-8 py-3 rounded-lg shadow-lg transition-all duration-200 hover:shadow-xl ${
              isDarkMode ? "bg-gray-700 text-white hover:bg-gray-600" : "bg-black text-white hover:bg-gray-800"
            }`}
            size="lg"
          >
            Entrar em Contato
          </Button>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className={`p-5 rounded-lg shadow-xl max-w-md w-full ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
            <div className="space-y-3">
              <div className="text-center">
                <h3 className={`text-xl font-bold ${isDarkMode ? "text-white" : "text-black"}`}>Entre em Contato</h3>
                <p className={`text-sm mt-2 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                  Informe seu nome para iniciarmos nossa conversa no WhatsApp
                </p>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-3">
                <div>
                  <label
                    htmlFor="name"
                    className={`block text-sm font-medium mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
                  >
                    Seu Nome
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
                      isDarkMode
                        ? "border-gray-600 bg-gray-700 text-white focus:ring-gray-500"
                        : "border-gray-300 bg-white text-black focus:ring-black"
                    }`}
                    placeholder="Digite seu nome"
                    required
                  />
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className={`flex-1 rounded-lg ${
                      isDarkMode
                        ? "bg-gray-600 text-white hover:bg-gray-500"
                        : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                    }`}
                  >
                    Cancelar
                  </Button>
                  <Button type="submit" className="flex-1 rounded-lg bg-green-600 text-white hover:bg-green-700">
                    Enviar WhatsApp
                  </Button>
                </div>
              </form>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
