import { CheckCircle2 } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"

const stats = [
  { value: "200+", labelKey: "stat1Label" as const },
  { value: "10+", labelKey: "stat2Label" as const },
  { value: "180+", labelKey: "stat3Label" as const },
]

const checkpoints = {
  mk: [
    "Сертифицирани BFT инсталатери",
    "Гарантирани материјали и монтажа",
    "Брза техничка поддршка",
    "Индивидуален пристап за секој клиент",
  ],
  al: [
    "Instalues të certifikuar BFT",
    "Materiale dhe montim me garanci",
    "Mbështetje teknike e shpejtë",
    "Qasje individuale për çdo klient",
  ],
}

export function About() {
  const { lang, t } = useLanguage()

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              {t.about.title}
            </h2>
            <p className="text-amber-500 font-semibold mb-6">{t.about.subtitle}</p>

            <p className="text-muted-foreground leading-relaxed mb-4">{t.about.p1}</p>
            <p className="text-muted-foreground leading-relaxed mb-8">{t.about.p2}</p>

            {/* Checkpoints */}
            <ul className="space-y-3">
              {checkpoints[lang].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="text-amber-500 mt-0.5 shrink-0" size={18} />
                  <span className="text-sm text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: stats + BFT badge */}
          <div className="flex flex-col gap-8">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map(({ value, labelKey }) => (
                <div
                  key={labelKey}
                  className="bg-gray-50 rounded-2xl p-6 text-center border border-border"
                >
                  <div className="text-3xl font-bold text-primary mb-1">{value}</div>
                  <div className="text-xs text-muted-foreground">{t.about[labelKey]}</div>
                </div>
              ))}
            </div>

            {/* BFT Partner card */}
            <div className="bg-gradient-to-br from-[#1a3a6e] to-[#0f1e3d] rounded-2xl p-8 text-white flex items-center gap-6">
              <div className="w-16 h-16 bg-amber-500 rounded-xl flex items-center justify-center shrink-0">
                <span className="text-2xl font-black text-white">BFT</span>
              </div>
              <div>
                <p className="font-bold text-lg">Official BFT Partner</p>
                <p className="text-blue-200/80 text-sm mt-1">
                  {lang === "mk"
                    ? "Овластен дистрибутер и инсталатер на BFT производи во Македонија"
                    : "Distributor dhe instalues i autorizuar i produkteve BFT në Maqedoni"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
