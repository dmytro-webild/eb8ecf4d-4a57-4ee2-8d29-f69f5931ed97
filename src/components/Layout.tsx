import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="default" data-pattern="stripes">
      <header data-webild-section="Header">
        <NavbarSlashLinks
          brand="La Hacienda Restaurant"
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
              name: "Menú",
              href: "#product"
            },
            {
              name: "Reseñas",
              href: "#testimonial"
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
            text: "Ordenar / Reservar",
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
          wordmark="La Hacienda Restaurant"
          stickerText="Sabor Tradicional · Springfield"
          newsletterTitle="Recibe nuestras ofertas de la semana y nuevos platillos"
          emailLabel="Correo electrónico*"
          emailPlaceholder="tu-correo@ejemplo.com"
          submitText="Suscribirse"
          imageSrc="https://images.pexels.com/photos/38343418/pexels-photo-38343418.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Platillos tradicionales en La Hacienda Restaurant"
          caption="/7037 Brookfield Plaza #2918, Springfield, VA 22150"
          columns={[
            {
              title: "Ubicación",
              items: [
                {
                  label: "7037 Brookfield Plaza #2918",
                  href: "#contact-reserve-form"
                },
                {
                  label: "Springfield, VA 22150",
                  href: "#contact-reserve-form"
                },
                {
                  label: "Ubicados en Brookfield Plaza",
                  href: "#contact-reserve-form"
                }
              ]
            },
            {
              title: "Horario",
              items: [
                {
                  label: "Lunes a Domingo: 10:00 AM - 2:00 AM"
                },
                {
                  label: "Abierto todos los días (Cierra 2 AM)"
                }
              ]
            },
            {
              title: "Contacto",
              items: [
                {
                  label: "Tel: (703) 866-0205",
                  href: "tel:7038660205"
                },
                {
                  label: "Rango: $10–20 por persona"
                }
              ]
            },
            {
              title: "Servicios",
              items: [
                {
                  label: "Comer en el lugar (Dine-in)"
                },
                {
                  label: "Para llevar (Takeout)"
                },
                {
                  label: "Entrega a domicilio (Delivery)"
                },
                {
                  label: "Pedidos en línea"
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
                  label: "Menú Destacado",
                  href: "#product"
                },
                {
                  label: "Reseñas de Clientes",
                  href: "#testimonial"
                },
                {
                  label: "Reservas",
                  href: "#contact-reserve-form"
                }
              ]
            }
          ]}
          copyright="© 2026 La Hacienda Restaurant. Todos los derechos reservados."
          credit="La Hacienda Restaurant - Springfield, VA"
          successText="¡Te has suscrito a las noticias de La Hacienda!"
          ariaLabel="Pie de página de La Hacienda Restaurant"
        />
      </footer>
    </div>
  );
}
