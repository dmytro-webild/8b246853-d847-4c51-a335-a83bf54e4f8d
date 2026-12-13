import { Outlet } from "react-router-dom";
import NavbarRisingLogo from "@/components/navbars/NavbarRisingLogo";
import FooterMarkColumnsBar from "@/components/sections/footer/FooterMarkColumnsBar";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-night text-deep-foreground">
      <header data-webild-section="Header">
        <NavbarRisingLogo
          brand="subco"
          links={[
            {
              text: "À PROPOS",
              href: "#about"
            },
            {
              text: "NOTRE DÉMARCHE",
              href: "#fleet"
            },
            {
              text: "PARTENAIRES",
              href: "#cabin"
            },
            {
              text: "sub",
              href: "#global"
            }
          ]}
          sideLinks={[
            {
              text: "QUÉBEC, CANADA",
              href: "#contact"
            },
            {
              text: "NOUS JOINDRE",
              href: "#contact"
            }
          ]}
          button={{
            text: "Book Your Flight",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterMarkColumnsBar
          brand="Altavento"
          columns={[
            {
              title: "Aircraft",
              items: [
                {
                  text: "V800",
                  href: "#fleet"
                },
                {
                  text: "V700",
                  href: "#fleet"
                },
                {
                  text: "V600",
                  href: "#fleet"
                },
                {
                  text: "V500",
                  href: "#fleet"
                },
                {
                  text: "V400",
                  href: "#fleet"
                },
                {
                  text: "V300",
                  href: "#fleet"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  text: "Our story",
                  href: "#support"
                },
                {
                  text: "Customer support",
                  href: "#support"
                },
                {
                  text: "Sustainability",
                  href: "#support"
                },
                {
                  text: "Careers",
                  href: "#support"
                },
                {
                  text: "News",
                  href: "#support"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  text: "Savannah, Georgia",
                  href: "#contact"
                },
                {
                  text: "Contact us",
                  href: "#contact"
                }
              ]
            }
          ]}
          legal="© Altavento concept"
          credit="Design by Webild"
        />
      </footer>
    </div>
  );
}
