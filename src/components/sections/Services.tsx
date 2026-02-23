import { useLanguage } from "@/context/LanguageContext"
import { cn } from "@/lib/utils"

// SVG icons matching the style from the screenshot
const ServiceIcons = [
  // Sliding gate
  () => (
    <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="20" width="36" height="24" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <line x1="14" y1="20" x2="14" y2="44" stroke="currentColor" strokeWidth="2" />
      <line x1="24" y1="20" x2="24" y2="44" stroke="currentColor" strokeWidth="2" />
      <rect x="4" y="14" width="36" height="6" rx="1" stroke="currentColor" strokeWidth="2.5" />
      <rect x="4" y="44" width="36" height="6" rx="1" stroke="currentColor" strokeWidth="2.5" />
      <path d="M44 32 L56 32 M52 28 L56 32 L52 36" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="20" y="29" width="6" height="6" rx="1" fill="currentColor" opacity="0.3" />
    </svg>
  ),
  // Wing gate
  () => (
    <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="18" width="24" height="28" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <rect x="36" y="18" width="24" height="28" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <line x1="12" y1="18" x2="12" y2="46" stroke="currentColor" strokeWidth="2" />
      <line x1="20" y1="18" x2="20" y2="46" stroke="currentColor" strokeWidth="2" />
      <line x1="44" y1="18" x2="44" y2="46" stroke="currentColor" strokeWidth="2" />
      <line x1="52" y1="18" x2="52" y2="46" stroke="currentColor" strokeWidth="2" />
      <circle cx="32" cy="14" r="3" stroke="currentColor" strokeWidth="2" />
      <path d="M29 14 L4 14 M35 14 L60 14" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" />
    </svg>
  ),
  // Garage door
  () => (
    <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="12" width="52" height="40" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <line x1="6" y1="22" x2="58" y2="22" stroke="currentColor" strokeWidth="2" />
      <line x1="6" y1="32" x2="58" y2="32" stroke="currentColor" strokeWidth="2" />
      <line x1="6" y1="42" x2="58" y2="42" stroke="currentColor" strokeWidth="2" />
      <circle cx="50" cy="7" r="3" stroke="currentColor" strokeWidth="2" />
      <path d="M50 10 L50 14" stroke="currentColor" strokeWidth="2" />
      <circle cx="32" cy="37" r="2" fill="currentColor" />
    </svg>
  ),
  // Road barrier
  () => (
    <svg viewBox="0 0 64 64" fill="none" className="w-14 h-14" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="28" width="8" height="28" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <rect x="4" y="22" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="2" />
      <path d="M12 30 L56 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <line x1="20" y1="27.3" x2="20" y2="33" stroke="currentColor" strokeWidth="2" />
      <line x1="32" y1="23.5" x2="32" y2="29.2" stroke="currentColor" strokeWidth="2" />
      <line x1="44" y1="19.7" x2="44" y2="25.4" stroke="currentColor" strokeWidth="2" />
      <circle cx="56" cy="18" r="4" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
]

export function Services() {
  const { t } = useLanguage()

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {t.services.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.services.subtitle}
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.services.items.map((item, i) => {
            const Icon = ServiceIcons[i]
            return (
              <div
                key={i}
                className={cn(
                  "group bg-white rounded-2xl p-8 shadow-sm border border-border",
                  "hover:shadow-lg hover:-translate-y-1 transition-all duration-300",
                  "flex flex-col"
                )}
              >
                {/* Icon */}
                <div className="text-primary mb-6 group-hover:text-amber-500 transition-colors">
                  <Icon />
                </div>

                {/* Title */}
                <h3 className="font-bold text-lg text-foreground mb-3 leading-snug">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {item.description}
                </p>

                {/* Link */}
                <a
                  href="#contact"
                  className="mt-6 text-sm font-medium text-primary hover:text-amber-500 transition-colors"
                >
                  {t.services.learnMore}
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
