import HeroWordmarkWindow from "@/components/sections/hero/HeroWordmarkWindow";
import AboutScatteredPolaroids from "@/components/sections/about/AboutScatteredPolaroids";
import ProductBestsellerTrack from "@/components/sections/product/ProductBestsellerTrack";
import MetricsStickerBand from "@/components/sections/metrics/MetricsStickerBand";
import TestimonialVideoCoverflow from "@/components/sections/testimonial/TestimonialVideoCoverflow";
import FaqSlashList from "@/components/sections/faq/FaqSlashList";
import ContactReserveForm from "@/components/sections/contact/ContactReserveForm";
import LoaderPanelFlick from "@/components/loaders/LoaderPanelFlick";

export default function HomePage() {
  return (
    <>
      <LoaderPanelFlick
        images={[
          "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&w=1200",
          "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&w=1200",
          "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&w=1200",
          "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&w=1200",
          "https://images.pexels.com/photos/1179863/pexels-photo-1179863.jpeg?auto=compress&w=1200"
        ]}
        label="/La Hacienda Restaurant"
        caption="/Auténtica Comida Mexicana y Latina en Brookfield Plaza"
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="La Hacienda"
          description="Auténtica cocina mexicana y latina en Springfield, VA. Saborea nuestros famosos Tacos Al Carbón, Ceviche Mixto, Enchiladas caseras, Sopa De Res y Salmón con vegetales en un ambiente acogedor."
          imageSrc="https://images.pexels.com/photos/27603257/pexels-photo-27603257.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Tacos al carbón y platillos tradicionales de La Hacienda Restaurant"
          leftLabel="/7037 Brookfield Plaza #2918"
          rightLabel="/Tel: (703) 866-0205"
          primaryButton={{
            text: "Ver Menú & Ordenar",
            href: "#product"
          }}
          marquee={[
            "Tacos Al Carbón",
            "Ceviche Mixto",
            "Sopa De Res",
            "Enchiladas",
            "Abierto hasta las 2 AM",
            "Brookfield Plaza"
          ]}
          introDelay={3}
          handoff
        />
      </div>

      <div id="about" data-webild-section="AboutScatteredPolaroids" data-webild-section-id="AboutScatteredPolaroids-1" data-section="about">
        <AboutScatteredPolaroids
          label="Nuestra Tradición"
          title="Sabor auténtico, recetas caseras y la calidez de nuestra tierra en Springfield"
          items={[
            {
              imageSrc: "https://images.pexels.com/photos/8230019/pexels-photo-8230019.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=1",
              imageAlt: "Tacos al carbón a la parrilla",
              caption: "Tacos Al Carbón recién asados",
              sticker: "Sazón Auténtico"
            },
            {
              imageSrc: "https://images.pexels.com/photos/29188618/pexels-photo-29188618.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=1",
              imageAlt: "Ceviche mixto con aguacate",
              caption: "Ceviche mixto de mariscos"
            },
            {
              imageSrc: "https://images.pexels.com/photos/20051307/pexels-photo-20051307.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=1",
              imageAlt: "Sopa de res reconfortante",
              caption: "Sopa De Res casera",
              sticker: "Receta Familiar"
            },
            {
              imageSrc: "https://images.pexels.com/photos/12431192/pexels-photo-12431192.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=1",
              imageAlt: "Salmón con vegetales",
              caption: "Salmón a la plancha con vegetales"
            },
            {
              imageSrc: "https://images.pexels.com/photos/33886331/pexels-photo-33886331.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=1",
              imageAlt: "Ambiente familiar de La Hacienda",
              caption: "Ambiente cálido y festivo"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="ProductBestsellerTrack" data-webild-section-id="ProductBestsellerTrack-1" data-section="product" data-scene>
        <ProductBestsellerTrack
          label="/Menú & Destacados"
          title="Especialidades de La Hacienda"
          items={[
            {
              name: "Tacos Al Carbon",
              price: "$14",
              imageSrc: "https://images.pexels.com/photos/8230019/pexels-photo-8230019.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=2",
              imageAlt: "Tacos al carbón con cilantro, cebollita y salsa casera"
            },
            {
              name: "Ceviche Mixto",
              price: "$16",
              imageSrc: "https://images.pexels.com/photos/29188618/pexels-photo-29188618.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=2",
              imageAlt: "Ceviche mixto de mariscos con limón y aguacate"
            },
            {
              name: "Quesadilla de Queso",
              price: "$10",
              imageSrc: "https://images.pexels.com/photos/25635789/pexels-photo-25635789.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Quesadilla dorada rellena de queso oaxaca fundido"
            },
            {
              name: "Enchilada Pollo / Carne",
              price: "$13",
              imageSrc: "https://images.pexels.com/photos/20051307/pexels-photo-20051307.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=2",
              imageAlt: "Enchiladas tradicionales bañadas en salsa verde o roja"
            },
            {
              name: "Sopa De Res",
              price: "$15",
              imageSrc: "https://images.pexels.com/photos/14179982/pexels-photo-14179982.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sopa de res casera con elote y vegetales de estación"
            },
            {
              name: "Salmon & Vegetables",
              price: "$18",
              imageSrc: "https://images.pexels.com/photos/12431192/pexels-photo-12431192.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=2",
              imageAlt: "Salmón a la plancha acompañado de vegetales salteados"
            },
            {
              name: "After All (Postres)",
              price: "$7",
              imageSrc: "https://picsum.photos/seed/495640143/1200/800",
              imageAlt: "Postres tradicionales churros flan y tres leches"
            }
          ]}
          button={{
            text: "Ordenar o Llamar: (703) 866-0205",
            href: "tel:7038660205"
          }}
        />
      </div>

      <div id="metrics-sticker-band" data-webild-section="MetricsStickerBand" data-webild-section-id="MetricsStickerBand-1" data-section="metrics-sticker-band">
        <MetricsStickerBand
          label="Servicio & Calidad"
          title="Visítanos en Brookfield Plaza"
          sticker="Abierto hasta las 2 AM"
          plainLabels
          maskReveal
          ariaLabel="Detalles y estadísticas de La Hacienda Restaurant"
          items={[
            {
              value: "10-20",
              prefix: "$",
              label: "promedio por persona",
              imageSrc: "https://images.pexels.com/photos/8230019/pexels-photo-8230019.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=3",
              imageAlt: "Tacos y platillos abundantes"
            },
            {
              value: "2 AM",
              label: "cierre diario (abierto tarde)",
              imageSrc: "https://images.pexels.com/photos/33886331/pexels-photo-33886331.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=2",
              imageAlt: "Ambiente nocturno acogedor"
            },
            {
              value: 110,
              suffix: "+",
              label: "reseñas de clientes en Maps",
              imageSrc: "https://images.pexels.com/photos/20051307/pexels-photo-20051307.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=3",
              imageAlt: "Clientes disfrutando en el restaurante"
            },
            {
              value: 4,
              suffix: " opciones",
              label: "Dine-in · Takeout · Delivery · Online",
              imageSrc: "https://picsum.photos/seed/1970998775/1200/800",
              imageAlt: "Servicio de mesa y pedidos para llevar"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialVideoCoverflow" data-webild-section-id="TestimonialVideoCoverflow-1" data-section="testimonial">
        <TestimonialVideoCoverflow
          label="Reseñas de Comensales"
          title="Lo que opinan nuestros clientes"
          items={[
            {
              name: "María G.",
              caption: "Comensal frecuente",
              quote: "Pedí el salmón con vegetales y estuvo delicioso, con un servicio excelente y amigable.",
              imageSrc: "https://picsum.photos/seed/1846478234/1200/800",
              imageAlt: "María G. cliente de La Hacienda Restaurant"
            },
            {
              name: "Carlos R.",
              caption: "Vecino de Springfield",
              quote: "Los Tacos Al Carbón tienen ese sazón auténtico a la parrilla. De lejos el mejor lugar en Brookfield Plaza.",
              imageSrc: "https://picsum.photos/seed/1180475394/1200/800",
              imageAlt: "Carlos R."
            },
            {
              name: "Sofía M.",
              caption: "Fan de la comida mexicana",
              quote: "El Ceviche Mixto y la Sopa De Res son espectaculares. Te atienden con una sonrisa desde que entras.",
              imageSrc: "https://picsum.photos/seed/683098082/1200/800",
              imageAlt: "Sofía M."
            },
            {
              name: "David P.",
              caption: "Cenas nocturnas",
              quote: "Excelente opción para cenar tarde ya que abren hasta las 2 AM. Los pedidos para llevar siempre salen a tiempo.",
              imageSrc: "https://picsum.photos/seed/214799380/1200/800",
              imageAlt: "David P."
            },
            {
              name: "Elena V.",
              caption: "Reuniones familiares",
              quote: "Las enchiladas de pollo y las quesadillas de queso son las preferidas de la familia. Porciones generosas por $10-$20.",
              imageSrc: "https://picsum.photos/seed/1915948392/1200/800",
              imageAlt: "Elena V."
            }
          ]}
        />
      </div>

      <div id="faq-slash-list" data-webild-section="FaqSlashList" data-webild-section-id="FaqSlashList-1" data-section="faq-slash-list">
        <FaqSlashList
          label="/Información Útil"
          title="Preguntas frecuentes sobre La Hacienda"
          description="Encuentra detalles sobre nuestra ubicación en Brookfield Plaza, horarios de atención, formas de pago y pedidos."
          sticker="Brookfield Plaza"
          items={[
            {
              title: "¿Dónde están ubicados exactamente?",
              description: "Estamos en 7037 Brookfield Plaza #2918, Springfield, VA 22150 (dentro de Brookfield Plaza), con estacionamiento disponible."
            },
            {
              title: "¿Cuáles son los horarios de atención y cierre?",
              description: "Atendemos todos los días de la semana y permanecemos abiertos hasta las 2:00 AM para tus antojos nocturnos."
            },
            {
              title: "¿Cómo puedo hacer un pedido para llevar o a domicilio?",
              description: "Puedes llamarnos al (703) 866-0205 o hacer tu pedido directamente desde nuestra web. Ofrecemos Dine-in, Takeout y Delivery."
            },
            {
              title: "¿Cuál es el rango de precios por persona?",
              description: "Nuestro rango de precios es de $10 a $20 por persona, ofreciendo platillos generosos y auténticos."
            },
            {
              title: "¿Cuáles son las especialidades recomendadas?",
              description: "No te pierdas los Tacos Al Carbón, Ceviche Mixto, Enchiladas de Pollo o Carne, Sopa De Res y el Salmón con Vegetales."
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="Reservas & Contacto"
          title="Reserva tu mesa u ordena por teléfono"
          description="Visítanos en Brookfield Plaza o envíanos un mensaje para coordinar tu reserva o pedido para llevar."
          submitText="Enviar mensaje / Reserva"
          successText="¡Gracias! Te responderemos muy pronto para confirmar tu pedido o reserva."
          details={[
            "7037 Brookfield Plaza #2918, Springfield, VA 22150",
            "Teléfono: (703) 866-0205",
            "Abierto diariamente hasta las 2:00 AM",
            "Promedio: $10 – $20 por persona | Dine-in · Takeout · Delivery"
          ]}
          imageAlt="Comedor acogedor de La Hacienda Restaurant"
          stickerText="La Hacienda · Springfield"
          labels={{
            name: "Nombre completo",
            email: "Correo electrónico",
            date: "Fecha de reserva / visita",
            guests: "Número de personas",
            note: "Consulta o pedido especial"
          }}
        />
      </div>
    </>
  );
}
