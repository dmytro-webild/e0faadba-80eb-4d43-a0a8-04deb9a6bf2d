import { useState } from "react";
import { X } from "lucide-react";
import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import ScrollReveal from "@/components/ui/ScrollReveal";

const selectionItems = [
  {
    title: "THE AVO Bagel",
    description: "Frisch. Leicht. Ausgewogen. Klicken zum Vergrößern.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3HRlQ1nnh4GZgBXN2EOLghUwYo7/uploaded-1786613661514-iz7j0zkk.jpg"
  },
  {
    title: "THE ROAST",
    description: "Frisch. Leicht. Ausgewogen. Klicken zum Vergrößern.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3HRlQ1nnh4GZgBXN2EOLghUwYo7/uploaded-1786613797472-ih10062f.jpg"
  },
  {
    title: "THE NORDIC",
    description: "Frisch. Leicht. Ausgewogen. Klicken zum Vergrößern.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3HRlQ1nnh4GZgBXN2EOLghUwYo7/uploaded-1786613902529-bipi0es9.jpg"
  },
  {
    title: "CHICKEN BOWL",
    description: "Frisch. Leicht. Ausgewogen. Klicken zum Vergrößern.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3HRlQ1nnh4GZgBXN2EOLghUwYo7/uploaded-1786614020952-asoctm45.jpg"
  },
  {
    title: "LACHS BOWL",
    description: "Frisch. Leicht. Ausgewogen. Klicken zum Vergrößern.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3HRlQ1nnh4GZgBXN2EOLghUwYo7/uploaded-1786614143359-5j6mksv0.jpg"
  },
  {
    title: "SWEET SELECTION",
    description: "Frisch. Leicht. Ausgewogen. Klicken zum Vergrößern.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3HRlQ1nnh4GZgBXN2EOLghUwYo7/uploaded-1786614597439-x87e7j1x.jpg"
  },
  {
    title: "DRESSINGS",
    description: "Frisch. Leicht. Ausgewogen. Klicken zum Vergrößern.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3HRlQ1nnh4GZgBXN2EOLghUwYo7/uploaded-1786614714526-ujqf87z9.jpg"
  }
];

export default function SelectionSection() {
  const [activeImage, setActiveImage] = useState("");

  return (
    <div data-webild-section="selection" data-section="selection" id="selection">
      <section aria-label="Unsere Auswahl Sektion" className="py-20">
        <div className="flex flex-col gap-8 md:gap-10">
          <div className="flex flex-col items-center w-content-width mx-auto gap-2">
            <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
              <p>{"Auswahl"}</p>
            </div>

            <TextAnimation
              text={"Unsere Auswahl"}
              variant={"fade"}
              gradientText={true}
              tag="h2"
              className="md:max-w-8/10 text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
            />

            <TextAnimation
              text={"Entdecken Sie unsere Vielfalt an frisch zubereiteten Snacks, Spezialitäten und Bagels."}
              variant={"fade"}
              gradientText={false}
              tag="p"
              className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance"
            />
          </div>

          <div className="w-content-width mx-auto max-w-2xl flex flex-col gap-8 justify-center">
            {selectionItems.map((item, index) => (
              <ScrollReveal key={item.title} variant="fade-blur" delay={index * 0.1} className="w-full group">
                <div 
                  className="block relative overflow-hidden rounded cursor-pointer"
                  onClick={() => setActiveImage(item.imageSrc)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setActiveImage(item.imageSrc);
                    }
                  }}
                >
                  <div className="h-80 xl:h-100 2xl:h-120 overflow-hidden">
                    <ImageOrVideo
                      imageSrc={item.imageSrc}
                      className="rounded group-hover:scale-105 transition-transform duration-500 object-cover w-full h-full"
                    />
                  </div>
                  <div className="absolute -inset-x-px -bottom-px h-2/5 backdrop-blur-xl mask-fade-top-overlay" aria-hidden="true" />
                  <div className="absolute inset-x-3 bottom-3 2xl:inset-x-4 2xl:bottom-4 z-10">
                    <div className="relative flex flex-col gap-1 md:gap-0 md:group-hover:gap-1 p-3 2xl:p-4 transition-all duration-400">
                      <div className="absolute inset-0 -z-10 card rounded translate-y-0 opacity-100 md:translate-y-full md:opacity-0 transition-all duration-400 ease-out md:group-hover:translate-y-0 md:group-hover:opacity-100" />
                      <h3 className="text-2xl font-semibold leading-snug text-foreground md:text-white transition-colors duration-400 md:group-hover:text-foreground">
                        {item.title}
                      </h3>
                      <div className="grid grid-rows-[1fr] md:grid-rows-[0fr] transition-all duration-400 ease-out md:group-hover:grid-rows-[1fr]">
                        <p className="overflow-hidden text-base leading-snug text-foreground opacity-100 md:opacity-0 transition-opacity duration-400 md:group-hover:opacity-100">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {activeImage ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md cursor-pointer"
            onClick={() => setActiveImage("")}
          >
            <div
              className="relative max-w-5xl max-h-[92vh] w-full flex items-center justify-center p-2"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveImage("")}
                className="absolute -top-3 -right-3 z-50 p-2.5 rounded-full bg-black/80 text-white hover:bg-black transition-colors cursor-pointer shadow-lg border border-white/20"
                aria-label="Schließen"
              >
                <X className="w-6 h-6" />
              </button>
              <img
                src={activeImage}
                alt="Vergrößerte Ansicht"
                className="max-w-full max-h-[88vh] object-contain rounded-xl shadow-2xl border border-white/10"
              />
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}