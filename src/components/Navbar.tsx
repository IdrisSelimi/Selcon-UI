import { useState } from "react"
import { Menu, X } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Navbar() {
  const { lang, setLang, t } = useLanguage()
  const [open, setOpen] = useState(false)

  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#services", label: t.nav.services },
    { href: "#about", label: t.nav.about },
    { href: "#faq", label: t.nav.faq },
    { href: "#contact", label: t.nav.contact },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-bold text-xl text-primary tracking-tight">SELCON</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Language toggle + CTA */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex rounded-md border border-border overflow-hidden text-xs font-semibold">
              <button
                onClick={() => setLang("mk")}
                className={cn(
                  "px-3 py-1.5 transition-colors",
                  lang === "mk"
                    ? "bg-primary text-white"
                    : "bg-white text-foreground/60 hover:text-foreground"
                )}
              >
                МК
              </button>
              <button
                onClick={() => setLang("al")}
                className={cn(
                  "px-3 py-1.5 transition-colors",
                  lang === "al"
                    ? "bg-primary text-white"
                    : "bg-white text-foreground/60 hover:text-foreground"
                )}
              >
                AL
              </button>
            </div>
            <Button size="sm" asChild>
              <a href="#contact">{t.nav.contact}</a>
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-foreground/70 hover:text-primary"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border bg-white px-4 py-4 space-y-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-sm font-medium text-foreground/70 hover:text-primary py-1"
            >
              {l.label}
            </a>
          ))}
          <div className="flex items-center gap-3 pt-2">
            <div className="flex rounded-md border border-border overflow-hidden text-xs font-semibold">
              <button
                onClick={() => setLang("mk")}
                className={cn(
                  "px-3 py-1.5 transition-colors",
                  lang === "mk"
                    ? "bg-primary text-white"
                    : "bg-white text-foreground/60"
                )}
              >
                МК
              </button>
              <button
                onClick={() => setLang("al")}
                className={cn(
                  "px-3 py-1.5 transition-colors",
                  lang === "al"
                    ? "bg-primary text-white"
                    : "bg-white text-foreground/60"
                )}
              >
                AL
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
