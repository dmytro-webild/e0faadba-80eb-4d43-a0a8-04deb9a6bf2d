import { Sparkles, Award, Clock, Building2 } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const benefits = [
  {
    icon: Sparkles,
    title: "FRISCH ZUBEREITET",
    description: "Catering, das zum Buisness passt..",
  },
  {
    icon: Award,
    title: "HOCHWERTIG PRÄSENTIERT",
    description: "Catering, das Eindruck macht.",
  },
  {
    icon: Clock,
    title: "ZUVERLÄSSIG GELIEFERT",
    description: "Pünktlich für Ihr Meeting.",
  },
  {
    icon: Building2,
    title: "FÜR UNTERNEHMEN",
    description: "Einfach geplant. Professionell umgesetzt.",
  },
];

export default function BenefitsSection() {
  return (
    <div data-webild-section="benefits" id="benefits">
      <section aria-label="Vorteile" className="py-6 md:py-10 border-y border-foreground/10 bg-card/40 backdrop-blur-sm">
        <div className="w-content-width mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {benefits.map((item, index) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} variant="fade" delay={index * 0.05} className="col-span-1">
                  <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-2.5 p-4 md:p-5 rounded-2xl bg-card/60 border border-foreground/10 transition-all hover:bg-card">
                    <div className="p-2.5 rounded-xl bg-foreground text-[#f9aa86] shrink-0 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xs md:text-sm font-bold tracking-wider text-foreground uppercase">
                        {item.title}
                      </h3>
                      <p className="text-xs md:text-sm text-foreground/80 mt-1 font-normal leading-snug">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}