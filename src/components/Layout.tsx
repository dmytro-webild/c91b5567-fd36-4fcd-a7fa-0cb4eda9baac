import { Outlet } from "react-router-dom";
import NavbarCrossMark from "@/components/navbars/NavbarCrossMark";
import FooterGlowWordmark from "@/components/sections/footer/FooterGlowWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="grain">
      <header data-webild-section="Header">
        <NavbarCrossMark
          brand="LISBON GLASS"
          navItems={[
            {
              name: "Objects",
              href: "#home"
            },
            {
              name: "Collection",
              href: "#services"
            },
            {
              name: "Editions",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="grain">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterGlowWordmark
          brand="LISBON GLASS"
          note="Hand-cast glass objects, made in small runs in our Lisbon studio."
          columns={[
            {
              title: "Studio",
              links: [
                {
                  text: "Collection",
                  href: "#services"
                },
                {
                  text: "Editions & Pricing",
                  href: "#pricing"
                },
                {
                  text: "Kind Words",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Information",
              links: [
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Studio Inquiries",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "Email us",
                  href: "#contact"
                },
                {
                  text: "Visit studio",
                  href: "#faq"
                }
              ]
            }
          ]}
          copyright="© 2026 LISBON GLASS. All rights reserved."
          wordmark={[
            "LISBON",
            "GLASS"
          ]}
        />
      </footer>
    </div>
  );
}
