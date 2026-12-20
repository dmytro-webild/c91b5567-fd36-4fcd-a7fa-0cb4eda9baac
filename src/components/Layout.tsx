import { Outlet } from "react-router-dom";
import NavbarCrossMark from "@/components/navbars/NavbarCrossMark";
import FooterGlowWordmark from "@/components/sections/footer/FooterGlowWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="grain">
      <header data-webild-section="Header">
        <NavbarCrossMark
          brand="KAYONGO BEATZ"
          navItems={[
            {
              name: "Beats",
              href: "#home"
            },
            {
              name: "Collections",
              href: "#services"
            },
            {
              name: "Licensing",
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
          brand="KAYONGO BEATZ"
          note="High-quality, cinematic music beats and sound kits crafted for modern producers and recording artists."
          columns={[
            {
              title: "Catalog",
              links: [
                {
                  text: "Featured Beats",
                  href: "#home"
                },
                {
                  text: "Curated Collections",
                  href: "#services"
                },
                {
                  text: "License Options",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "Producer Reviews",
                  href: "#testimonial"
                },
                {
                  text: "Licensing FAQ",
                  href: "#faq"
                },
                {
                  text: "Direct Inquiry",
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
                  text: "Send a Message",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 KAYONGO BEATZ. All rights reserved."
          wordmark={[
            "KAYONGO",
            "BEATZ"
          ]}
        />
      </footer>
    </div>
  );
}
