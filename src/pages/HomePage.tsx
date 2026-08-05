import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSimple from '@/components/sections/faq/FaqSimple';
import FeaturesDetailedCards from '@/components/sections/features/FeaturesDetailedCards';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import HeroBillboardTiltedCarousel from '@/components/sections/hero/HeroBillboardTiltedCarousel';
import MetricsIconCards from '@/components/sections/metrics/MetricsIconCards';
import SocialProofMarquee from '@/components/sections/social-proof/SocialProofMarquee';
import TestimonialColumnMarqueeCards from '@/components/sections/testimonial/TestimonialColumnMarqueeCards';
import { Award, Users, Utensils } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboardTiltedCarousel
      tag="Exzellentes Catering für Ihr Event"
      title="Kulinarische Highlights für besondere Anlässe"
      description="Wir bringen erstklassige Geschmackserlebnisse direkt zu Ihrem Event – von Firmenfeiern bis hin zu privaten Jubiläen."
      primaryButton={{
        text: "Jetzt anfragen",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Unsere Services",
        href: "#services",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/wedding-table-serving-wedding-decor_8353-8510.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/bouquet-table_1157-797.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fried-shrimps-with-cucumber-rolls_140725-6657.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/table-arrangement-with-flowers-top-view_23-2148966218.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fish-slices-with-herbs-sliced-lemon_140725-3606.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-chef-holding-food-plate_23-2148510813.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesDetailedCards
      tag="Warum wir?"
      title="Qualität, die man schmeckt"
      description="Wir legen höchsten Wert auf frische Zutaten, kreative Konzepte und einen erstklassigen Service."
      items={[
        {
          title: "Frische Zutaten",
          description: "Nur das Beste kommt auf den Tisch. Regionale und saisonale Lebensmittel für maximale Frische.",
          tags: [
            "BIO",
            "Regional",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/overhead-view-rice-grains-polenta-puffed-rice-cake-vegetables-wooden-table_23-2148062366.jpg",
        },
        {
          title: "Exzellenter Service",
          description: "Unser aufmerksames Team kümmert sich um alles, damit Sie sich voll auf Ihre Gäste konzentrieren können.",
          tags: [
            "Service",
            "Professional",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-businessman-serving-food-office-party_637285-12733.jpg",
        },
        {
          title: "Individuelle Planung",
          description: "Jedes Event ist einzigartig. Wir planen gemeinsam mit Ihnen Ihr ganz persönliches Menü.",
          tags: [
            "Individuell",
            "Beratung",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/woman-working-as-professional-chef_23-2151864194.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="menu" data-section="menu">
    <SectionErrorBoundary name="menu">
          <FeaturesRevealCardsBento
      tag="Auswahl"
      title="Unsere kulinarischen Angebote"
      description="Entdecken Sie die Vielfalt unserer Menüs, zusammengestellt aus den besten Zutaten der Saison."
      items={[
        {
          title: "Fingerfood",
          description: "Kleine Köstlichkeiten, groß im Geschmack.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/bruschetta_74190-5578.jpg",
        },
        {
          title: "Hauptgänge",
          description: "Von traditionell bis modern.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-street-food-still-life_23-2151535343.jpg",
        },
        {
          title: "Desserts",
          description: "Süße Vollendung.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-dessert-chocolate-souffle-with-berries_141793-4301.jpg",
        },
        {
          title: "Getränke",
          description: "Erfrischend kuratiert.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-close-up-shot-martini-glasses-party-table-restaurant-dinnerware-glassware-alcohol-festive-celebration-drinks-beverages-mood_7502-5858.jpg",
        },
        {
          title: "Salate",
          description: "Frisch und gesund.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/salad-with-grilled-vegetables-broccoli_141793-931.jpg",
        },
        {
          title: "Brotkörbe",
          description: "Handwerklich gebacken.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/table-lunch-restaurant-catering-cooking_1203-5221.jpg",
        },
        {
          title: "Buffets",
          description: "Alles was Ihr Herz begehrt.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/lot-variety-fruits-drinks-served-celebration-table_8353-9832.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsIconCards
      tag="Erfahrung"
      title="Zahlen die überzeugen"
      description="Jahre der Erfahrung garantieren ein reibungsloses Catering."
      metrics={[
        {
          icon: Users,
          title: "Zufriedene Kunden",
          value: "500+",
        },
        {
          icon: Utensils,
          title: "Events betreut",
          value: "1200+",
        },
        {
          icon: Award,
          title: "Jahre Erfahrung",
          value: "15",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialColumnMarqueeCards
      tag="Kundenstimmen"
      title="Was unsere Kunden sagen"
      description="Lassen Sie sich von unseren zufriedenen Kunden überzeugen."
      testimonials={[
        {
          name: "Sarah Meyer",
          role: "Firmenkundin",
          quote: "Fantastisches Essen und ein Service, der keine Wünsche offen ließ.",
          imageSrc: "http://img.b2bpic.net/free-photo/having-lunch-spacious-restaurant_52683-117480.jpg",
        },
        {
          name: "Thomas Weber",
          role: "Hochzeitspaar",
          quote: "Unsere Gäste schwärmen noch immer vom Catering auf unserer Hochzeit.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-happy-people-with-delicious-food_23-2149152872.jpg",
        },
        {
          name: "Julia Schneider",
          role: "Eventplanerin",
          quote: "Absolut professionell. Jederzeit wieder eine hervorragende Zusammenarbeit.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-people-with-cake_23-2149305072.jpg",
        },
        {
          name: "Markus Hoffmann",
          role: "Projektleiter",
          quote: "Pünktlich, lecker und kreativ. Einfach spitze!",
          imageSrc: "http://img.b2bpic.net/free-photo/three-serious-young-businesspeople-watching-data-pc-tablet_1262-20473.jpg",
        },
        {
          name: "Lisa Krüger",
          role: "Privatkundin",
          quote: "Ein unvergesslicher Abend dank der tollen Speisen.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-waitress-standing-counter_1170-668.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSimple
      tag="Hilfe"
      title="Häufige Fragen"
      description="Alles, was Sie über unsere Abläufe wissen müssen."
      items={[
        {
          question: "Wie lange im Voraus sollte ich buchen?",
          answer: "Für kleine Events etwa 2-4 Wochen, für große Hochzeiten oder Firmenevents empfehlen wir 3-6 Monate.",
        },
        {
          question: "Gibt es vegane Optionen?",
          answer: "Ja, wir bieten eine Vielzahl an rein pflanzlichen Menüoptionen an.",
        },
        {
          question: "Können Sie auch Geschirr stellen?",
          answer: "Wir bieten einen Full-Service inklusive Geschirr, Besteck und Personal an.",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="partners" data-section="partners">
    <SectionErrorBoundary name="partners">
          <SocialProofMarquee
      tag="Referenzen"
      title="Unsere Partner"
      description="Zusammen mit unseren Partnern garantieren wir höchste Qualität."
      names={[
        "TechCorp",
        "InnovateLab",
        "DesignStudio",
        "GrowthAgency",
        "StartupHub",
        "CreativeSolutions",
        "NextGenSoft",
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Kontakt"
      text="Bereit für ein kulinarisches Highlight? Senden Sie uns eine Anfrage für Ihr nächstes Event."
      primaryButton={{
        text: "Jetzt anfragen",
        href: "mailto:anfrage@betrcatering.de",
      }}
      secondaryButton={{
        text: "Rufen Sie an",
        href: "tel:+49123456789",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
