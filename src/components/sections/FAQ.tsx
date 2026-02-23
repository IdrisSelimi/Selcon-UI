import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import { cn } from "@/lib/utils"

const faqs = {
  mk: [
    {
      q: "Колку време трае инсталацијата?",
      a: "Времето за инсталација варира во зависност од сложеноста на вашиот систем. Повеќето резиденцијални инсталации се завршуваат во рок од 1–3 дена.",
    },
    {
      q: "Дали нудите гаранции на вашите производи?",
      a: "Да, обезбедуваме сеопфатни гаранции на сите наши производи и инсталации. Периодите на гаранција варираат според типот на производот.",
    },
    {
      q: "Можам ли да го контролирам мојот систем од далечина?",
      a: "Апсолутно! Нашите системи доаѓаат со интеграција со мобилна апликација, што ви овозможува да ја контролирате и следите автоматизацијата на вашите врати од секаде.",
    },
    {
      q: "Дали вршите сервисирање и одржување?",
      a: "Да, нудиме редовни сервисни прегледи и брза техничка поддршка за сите инсталирани системи, за да работат беспрекорно во секое време.",
    },
  ],
  al: [
    {
      q: "Sa kohë zgjat instalimi?",
      a: "Koha e instalimit ndryshon në varësi të kompleksitetit të sistemit tuaj. Shumica e instalimeve rezidenciale përfundojnë brenda 1–3 ditëve.",
    },
    {
      q: "A ofroni garanci për produktet tuaja?",
      a: "Po, sigurojmë garanci gjithëpërfshirëse për të gjitha produktet dhe instalimet tona. Periudhat e garancisë ndryshojnë sipas llojit të produktit.",
    },
    {
      q: "A mund ta kontrolloj sistemin tim nga distanca?",
      a: "Absolutisht! Sistemet tona vijnë me integrim të aplikacionit celular, duke ju lejuar të kontrolloni dhe monitoroni automatizimin e dyerve tuaja nga kudo.",
    },
    {
      q: "A kryeni servisim dhe mirëmbajtje?",
      a: "Po, ofrojmë kontrolle të rregullta të servisit dhe mbështetje teknike të shpejtë për të gjitha sistemet e instaluara, për të siguruar funksionim të pandërprerë.",
    },
  ],
}

const headings = {
  mk: {
    title: "Често поставувани прашања",
    subtitle: "Брзи одговори на вообичаени прашања",
  },
  al: {
    title: "Pyetjet e shpeshta",
    subtitle: "Përgjigje të shpejta për pyetjet e zakonshme",
  },
}

export function FAQ() {
  const { lang } = useLanguage()
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const items = faqs[lang]
  const heading = headings[lang]

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {heading.title}
          </h2>
          <p className="text-lg text-muted-foreground">{heading.subtitle}</p>
        </div>

        <div className="space-y-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="border border-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-foreground pr-4">{item.q}</span>
                <ChevronDown
                  size={18}
                  className={cn(
                    "text-muted-foreground shrink-0 transition-transform duration-200",
                    openIndex === i && "rotate-180"
                  )}
                />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border pt-4">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
