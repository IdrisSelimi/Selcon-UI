import { ArrowRight, Shield, Zap, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/LanguageContext"

const features = [
  { icon: Shield, labelMk: "Сигурност", labelAl: "Siguri" },
  { icon: Zap, labelMk: "Брза инсталација", labelAl: "Instalim i shpejtë" },
  { icon: Wrench, labelMk: "Сервис & одржување", labelAl: "Servis & mirëmbajtje" },
]

export function Hero() {
  const { lang, t } = useLanguage()

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-gradient-to-br from-[#0f1e3d] via-[#1a3a6e] to-[#1a3a6e]"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(255,255,255,0.05) 40px, rgba(255,255,255,0.05) 80px)",
          }}
        />
      </div>

      {/* Decorative circles */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 text-amber-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <Shield size={14} />
            {t.hero.badge}
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {t.hero.title}
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-blue-100/80 leading-relaxed mb-10 max-w-2xl">
            {t.hero.subtitle}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 mb-16">
            <Button size="lg" variant="accent" asChild>
              <a href="#contact">
                {t.hero.cta}
                <ArrowRight size={18} className="ml-2" />
              </a>
            </Button>
            <Button
              size="lg"
              className="bg-white/10 text-white border border-white/20 hover:bg-white/20"
              asChild
            >
              <a href="#services">{t.hero.ctaSecondary}</a>
            </Button>
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-4">
            {features.map(({ icon: Icon, labelMk, labelAl }) => (
              <div
                key={labelMk}
                className="flex items-center gap-2 bg-white/10 rounded-lg px-4 py-2 text-white/90 text-sm"
              >
                <Icon size={16} className="text-amber-400" />
                {lang === "mk" ? labelMk : labelAl}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 80L60 74.7C120 69.3 240 58.7 360 53.3C480 48 600 48 720 53.3C840 58.7 960 69.3 1080 72C1200 74.7 1320 69.3 1380 66.7L1440 64V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  )
}
