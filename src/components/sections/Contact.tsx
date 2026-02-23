import { useState, type FormEvent } from "react"
import { Mail, Phone, MapPin, Send, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/LanguageContext"

const inputClass =
  "w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

const labelClass =
  "block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wide"

export function Contact() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" })
  const [sent, setSent] = useState(false)

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const subject = encodeURIComponent(
      `Барање од ${form.name}${form.service ? ` - ${form.service}` : ""}`
    )
    const body = encodeURIComponent(
      [
        `Ime: ${form.name}`,
        `Email: ${form.email}`,
        `Telefon: ${form.phone}`,
        form.service ? `Usluga: ${form.service}` : "",
        "",
        form.message,
      ]
        .filter((line) => line !== undefined)
        .join("\n")
    )
    window.location.href = `mailto:Info@selcon.online?subject=${subject}&body=${body}`
    setSent(true)
    setForm({ name: "", email: "", phone: "", service: "", message: "" })
    setTimeout(() => setSent(false), 4000)
  }

  const infoItems = [
    {
      icon: Phone,
      label: t.contact.phone,
      lines: [
        { value: "+389 70 271 594", href: "tel:+38970271594" },
        { value: "+389 42 213 608", href: "tel:+38942213608" },
      ],
    },
    {
      icon: Mail,
      label: t.contact.email,
      lines: [{ value: "Info@selcon.online", href: "mailto:Info@selcon.online" }],
    },
    {
      icon: MapPin,
      label: t.contact.address,
      lines: [
        { value: "УЛ. ЈНА 144", href: undefined },
        { value: "Гостивар", href: undefined },
      ],
    },
  ]

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {t.contact.title}
          </h2>
          <p className="text-lg text-muted-foreground">{t.contact.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            {infoItems.map(({ icon: Icon, label, lines }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-0.5">
                    {label}
                  </p>
                  {lines.map(({ value, href }) =>
                    href ? (
                      <a key={value} href={href} className="block text-foreground font-medium hover:text-primary transition-colors">
                        {value}
                      </a>
                    ) : (
                      <span key={value} className="block text-foreground font-medium">{value}</span>
                    )
                  )}
                </div>
              </div>
            ))}

            {/* Decorative card */}
            <div className="mt-8 bg-gradient-to-br from-[#1a3a6e] to-[#0f1e3d] rounded-2xl p-6 text-white">
              <p className="font-bold mb-2">SELCON</p>
              <p className="text-blue-200/80 text-sm">{t.footer.tagline}</p>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-white rounded-2xl p-8 shadow-sm border border-border space-y-5"
          >
            {/* Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>{t.contact.namePlaceholder}</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t.contact.namePlaceholder}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{t.contact.emailPlaceholder}</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder={t.contact.emailPlaceholder}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Phone + Service */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>{t.contact.phonePlaceholder}</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder={t.contact.phonePlaceholder}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{t.contact.serviceLabel}</label>
                <div className="relative">
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className={`${inputClass} appearance-none pr-9 ${!form.service ? "text-muted-foreground" : "text-foreground"}`}
                  >
                    <option value="" disabled>{t.contact.servicePlaceholder}</option>
                    {t.contact.services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                  />
                </div>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className={labelClass}>{t.contact.messagePlaceholder}</label>
              <textarea
                name="message"
                required
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder={t.contact.messagePlaceholder}
                className={`${inputClass} resize-none`}
              />
            </div>

            <Button type="submit" size="lg" className="w-full gap-2">
              <Send size={16} />
              {sent ? "✓ Испратено!" : t.contact.send}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
