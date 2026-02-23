import { Facebook } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"

export function Footer() {
  const { t } = useLanguage()

  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#services", label: t.nav.services },
    { href: "#about", label: t.nav.about },
    { href: "#faq", label: t.nav.faq },
    { href: "#contact", label: t.nav.contact },
  ]

  return (
    <footer className="bg-[#0f1e3d] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-amber-500 rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <div>
              <p className="font-bold text-lg leading-none">SELCON</p>
              <p className="text-blue-300/70 text-xs">{t.footer.tagline}</p>
            </div>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-blue-200/70 hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Email + Facebook */}
          <div className="flex flex-col items-center md:items-end gap-2">
            <a
              href="mailto:Info@selcon.online"
              className="text-sm text-blue-200/70 hover:text-amber-400 transition-colors"
            >
              Info@selcon.online
            </a>
            <a
              href="https://www.facebook.com/selconautomatic/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-blue-200/70 hover:text-[#1877f2] transition-colors"
            >
              <Facebook size={15} />
              selconautomatic
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-xs text-blue-300/50">
          © {new Date().getFullYear()} SELCON. {t.footer.rights}
        </div>
      </div>
    </footer>
  )
}
