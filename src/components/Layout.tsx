import FooterSimpleCard from '@/components/sections/footer/FooterSimpleCard';
import NavbarInline from '@/components/ui/NavbarInline';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "Services",
    "href": "#services"
  },
  {
    "name": "Menu",
    "href": "#menu"
  },
  {
    "name": "Testimonials",
    "href": "#testimonials"
  },
  {
    "name": "Contact",
    "href": "#contact"
  },
  {
    "name": "Hero",
    "href": "#hero"
  },
  {
    "name": "Metrics",
    "href": "#metrics"
  },
  {
    "name": "Faq",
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
              label: "anfrage@betrcatering.de",
              href: "mailto:anfrage@betrcatering.de",
            },
            {
              label: "+49 123 456789",
              href: "tel:+49123456789",
            },
          ],
        },
        {
          title: "Menü",
          items: [
            {
              label: "Fingerfood",
              href: "#menu",
            },
            {
              label: "Buffets",
              href: "#menu",
            },
            {
              label: "Getränke",
              href: "#menu",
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
