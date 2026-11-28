import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="default" data-pattern="stripes">
      <header data-webild-section="Header">
        <NavbarSlashLinks
          brand="Mercado Sabor Latino"
          navItems={[
            {
              name: "Inicio",
              href: "#hero"
            },
            {
              name: "Nosotros",
              href: "#about"
            },
            {
              name: "Productos",
              href: "#product"
            },
            {
              name: "Preguntas",
              href: "#faq-slash-list"
            },
            {
              name: "Contacto",
              href: "#contact-reserve-form"
            }
          ]}
          primaryButton={{
            text: "Visítanos",
            href: "#contact-reserve-form"
          }}
          introDelay={3}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="default" data-pattern="stripes">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterWordmarkMarquee
          wordmark="Mercado Sabor Latino"
          stickerText="Sabor auténtico"
          newsletterTitle="Recibe ofertas y recetas en tu correo"
          emailLabel="Correo electrónico*"
          emailPlaceholder="hola@mercadosaborlatino.com"
          submitText="Suscribirse"
          imageSrc="https://img.b2bpic.net/free-photo/female-holding-watermelon-while-purchasing-fruits-market_23-2148209689.jpg"
          imageAlt="Cliente seleccionando vegetales frescos en Mercado Sabor Latino"
          caption="/Lo mejor de nuestra tierra cada día"
          columns={[
            {
              title: "Dirección",
              items: [
                {
                  label: "Calle de la Hispanidad 450",
                  href: "#contact-reserve-form"
                },
                {
                  label: "Ver en mapa",
                  href: "#contact-reserve-form"
                }
              ]
            },
            {
              title: "Horario",
              items: [
                {
                  label: "Lun - Sáb: 8:00 - 21:00"
                },
                {
                  label: "Dom: 9:00 - 18:00"
                }
              ]
            },
            {
              title: "Contacto",
              items: [
                {
                  label: "hola@mercadosaborlatino.com",
                  href: "mailto:hola@mercadosaborlatino.com"
                }
              ]
            },
            {
              title: "Navegación",
              items: [
                {
                  label: "Inicio",
                  href: "#hero"
                },
                {
                  label: "Nosotros",
                  href: "#about"
                },
                {
                  label: "Productos",
                  href: "#product"
                },
                {
                  label: "Preguntas frecuentes",
                  href: "#faq-slash-list"
                }
              ]
            },
            {
              title: "Redes sociales",
              items: [
                {
                  label: "Instagram",
                  href: "#"
                },
                {
                  label: "Facebook",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 Mercado Sabor Latino. Todos los derechos reservados."
          credit="Mercado Sabor Latino"
          successText="¡Te has suscrito correctamente!"
          ariaLabel="Pie de página"
        />
      </footer>
    </div>
  );
}
