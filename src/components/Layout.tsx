import FooterSimpleCard from '@/components/sections/footer/FooterSimpleCard';
import NavbarInline from '@/components/ui/NavbarInline';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
    {
      "name": "Business Breakfast",
      "href": "#menu"
    },
    {
      "name": "Business Lunch",
      "href": "#lunch"
    },
    {
      "name": "Unsere Auswahl",
      "href": "#selection"
    },
    {
      "name": "Warum betr?",
      "href": "#services"
    },
    {
      "name": "FAQ",
      "href": "#faq"
    }
  ];

  return (
    <StyleProvider buttonVariant="elastic" siteBackground="floatingGradient" heroBackground="cornerGlow">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarInline
      logo="BetrCatering"
      ctaButton={{
        text: "Anfrage senden",
        href: "#contact",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterSimpleCard
      brand="BetrCatering"
      columns={[
        {
          title: "Kontakt",
          items: [
            {
              label: "betrcatering@gmail.com",
              href: "mailto:betrcatering@gmail.com",
            },
            {
              label: "+49 176 61325375",
              href: "tel:+4917661325375",
            },
          ],
        },
      ]}
      copyright="© 2024 BetrCatering. Alle Rechte vorbehalten."
      links={[
        {
          label: "Datenschutz",
          href: "#",
        },
        {
          label: "Impressum",
          href: "#",
        },
      ]}
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
