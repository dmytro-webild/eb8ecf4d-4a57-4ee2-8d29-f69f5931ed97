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
          "https://img.b2bpic.net/free-photo/medium-shot-woman-looking-veggies_23-2148648918.jpg",
          "https://img.b2bpic.net/free-photo/supermarket-worker-supplying-fruit-department-with-food_342744-1075.jpg",
          "https://img.b2bpic.net/free-photo/young-adult-woman-pouring-cereal-container-while-buying-bulk-grocery-store_662251-1355.jpg",
          "https://img.b2bpic.net/free-photo/young-woman-supermarket-with-vegetables-fruits-buying-groceries_169016-19509.jpg",
          "https://img.b2bpic.net/free-photo/portrait-person-eating-watermelon_23-2151553602.jpg"
        ]}
        label="/Seleccionando lo mejor"
        caption="/Frutas y especias frescas"
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="Sabor Latino"
          description="Productos frescos, cortes tradicionales y especias auténticas para tu cocina."
          imageSrc="https://img.b2bpic.net/free-photo/top-view-food-ingredients-with-spices_23-2148834781.jpg"
          imageAlt="colorful spices and fresh peppers"
          leftLabel="/Desde 1995"
          rightLabel="/Descubre más"
          marquee={[
            "Frutas y verduras",
            "Carnicería artesanal",
            "Especias importadas"
          ]}
          introDelay={3}
          handoff
        />
      </div>

      <div id="about" data-webild-section="AboutScatteredPolaroids" data-webild-section-id="AboutScatteredPolaroids-1" data-section="about">
        <AboutScatteredPolaroids
          label="Nuestra historia"
          title="Tres décadas trayendo la tradición y calidez de nuestras familias a tu mesa"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/pineapples-ready-sale_23-2151526606.jpg",
              imageAlt: "Pineapples ready for sale",
              caption: "Fundado por Raúl Ruiz",
              sticker: "Desde 1997"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/raw-meat-products-glass-counter_7502-4756.jpg",
              imageAlt: "Raw meat products in glass counter.",
              caption: "Carnicería tradicional"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/pineapples-ready-sale_23-2151526664.jpg",
              imageAlt: "Pineapples ready for sale",
              caption: "Frutas de nuestra tierra",
              sticker: "100% fresco"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/pile-red-dry-peppers_23-2148211114.jpg",
              imageAlt: "Pile of red dry peppers",
              caption: "Especias y chiles secos"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/arrangement-vegetable-wicker-basket-market_23-2148209835.jpg",
              imageAlt: "Arrangement of vegetable in wicker basket at market",
              caption: "Calidad en cada receta"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="ProductBestsellerTrack" data-webild-section-id="ProductBestsellerTrack-1" data-section="product" data-scene>
        <ProductBestsellerTrack
          label="/Nuestra Selección"
          title="Lo mejor de nuestra tierra"
          items={[
            {
              name: "Frutas tropicales",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-glad-lovely-woman-poses-naked-wears-summer-hat-holds-organic-exotic-papaya_273609-2171.jpg",
              imageAlt: "portrait of glad lovely woman poses naked, wears summer hat, holds organic exotic papaya"
            },
            {
              name: "Panadería dulce",
              imageSrc: "https://img.b2bpic.net/free-photo/set-breads-stored-sale-consumption-supermarket_169016-49108.jpg",
              imageAlt: "Set of breads stored for sale and consumption in supermarket"
            },
            {
              name: "Especias y chiles",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-different-vegetables-cut-into-pieces-round-tree-wood-board-raw-sienna-background_140725-137591.jpg",
              imageAlt: "Top view different vegetables cut into pieces on round tree wood board on raw sienna background"
            },
            {
              name: "Carnicería fresca",
              imageSrc: "https://img.b2bpic.net/free-photo/incognito-female-butcher-showing-meat-counter_7502-4790.jpg",
              imageAlt: "Incognito female butcher showing meat behind counter."
            },
            {
              name: "Lácteos y cremas",
              imageSrc: "https://img.b2bpic.net/free-photo/different-types-cheeses-brown-silk-textile-table_23-2148101607.jpg",
              imageAlt: "Different types of cheeses and brown silk textile on table"
            },
            {
              name: "Granos y abarrotes",
              imageSrc: "https://img.b2bpic.net/free-photo/black-beans-pour-out-from-sack-bag-floor_1150-35416.jpg",
              imageAlt: "black beans pour out from sack bag to floor"
            },
            {
              name: "Botanas y dulces",
              imageSrc: "https://img.b2bpic.net/free-photo/female-butcher-demonstrating-meat-woman_7502-4774.jpg",
              imageAlt: "butcher serving customer at counter"
            }
          ]}
          button={{
            text: "Visítanos hoy",
            href: "#contact-reserve-form"
          }}
        />
      </div>

      <div id="metrics-sticker-band" data-webild-section="MetricsStickerBand" data-webild-section-id="MetricsStickerBand-1" data-section="metrics-sticker-band">
        <MetricsStickerBand
          label="Calidad comprobada"
          title="Orgullo por lo nuestro"
          sticker="100% auténtico"
          plainLabels
          maskReveal
          ariaLabel="Estadísticas y fortalezas de Mercado Sabor Latino"
          items={[
            {
              value: 29,
              suffix: " años",
              label: "en la comunidad",
              imageSrc: "https://img.b2bpic.net/free-photo/chalkboard-bright-bowls-cereals-bottles_23-2147962297.jpg",
              imageAlt: "bowls of cereal on table"
            },
            {
              value: 500,
              suffix: "+",
              label: "productos importados",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-woman-shopping-with-mask_23-2149445532.jpg",
              imageAlt: "Medium shot woman shopping with mask"
            },
            {
              value: 100,
              suffix: "%",
              label: "frescura garantizada",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-vegetables-as-basket-tomato-plaid-cloth-with-pepper-tomato-garlic-bunch-dill-cutting-board-black-surface_141793-16418.jpg",
              imageAlt: "Top view of vegetables as basket of tomato on plaid cloth with pepper tomato garlic bunch of dill on cutting board on black surface"
            },
            {
              value: 6,
              suffix: " días",
              label: "atención semanal",
              imageSrc: "https://img.b2bpic.net/free-photo/man-selling-food-streets-india_1353-197.jpg",
              imageAlt: "Man selling food on the streets of India"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialVideoCoverflow" data-webild-section-id="TestimonialVideoCoverflow-1" data-section="testimonial">
        <TestimonialVideoCoverflow
          label="Testimonios"
          title="Opiniones de nuestros vecinos"
          items={[
            {
              name: "Daniela Martínez",
              caption: "Vecina del barrio",
              quote: "Encuentro siempre los plátanos maduros perfectos y el cilantro fresquito. Me recuerda a la tienda de mi infancia.",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-young-gardener-girl-apron-summer-hat-holding-crate-full-vegetables-fresh-eggplant-with-smile-face-standing-pink-wall_141793-82010.jpg",
              imageAlt: "Happy young gardener girl in apron and summer hat holding crate full of vegetables and fresh eggplant  with smile on face standing over pink wall"
            },
            {
              name: "Sergio Torres",
              caption: "Cocinero aficionado",
              quote: "La variedad de chiles secos y especias importadas es increíble. Consigo todo para mis salsas tradicionales.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-person-eating-watermelon_23-2151553602.jpg",
              imageAlt: "man holding fresh watermelons"
            },
            {
              name: "Marta Herrera",
              caption: "Compradora semanal",
              quote: "La atención en la carnicería es excelente. Los cortes para asado y la cecina siempre están impecables.",
              imageSrc: "https://img.b2bpic.net/free-photo/elderly-woman-shopping-customer-day_23-2151638444.jpg",
              imageAlt: "Elderly woman shopping during customer day"
            },
            {
              name: "Alejandro Navarro",
              caption: "Residente local",
              quote: "Los quesos frescos y las tortillas recién hechas marcan la diferencia. Es nuestro mercado de confianza.",
              imageSrc: "https://img.b2bpic.net/free-photo/retail-grocery-shopping-delivery-concept-handsome-courier-black-apron-handing-box-with-g_1258-59907.jpg",
              imageAlt: "Retail grocery shopping and delivery concept handsome courier in black apron handing over box with g..."
            },
            {
              name: "Isabel Vargas",
              caption: "Cliente fiel",
              quote: "Me encanta el olor a pan fresco por la mañana y encontrar los dulces típicos que no se ven en otros lados.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-woman-shopping-organic-products_23-2148672830.jpg",
              imageAlt: "Portrait of woman shopping organic products"
            }
          ]}
        />
      </div>

      <div id="faq-slash-list" data-webild-section="FaqSlashList" data-webild-section-id="FaqSlashList-1" data-section="faq-slash-list">
        <FaqSlashList
          label="/Dudas frecuentes"
          title="Antes de visitarnos"
          description="Información útil sobre nuestras instalaciones y servicios para planificar tu compra con comodidad."
          sticker="Ven a visitarnos"
          items={[
            {
              title: "¿Cuáles son sus horarios de atención?",
              description: "Abrimos de lunes a sábado de 8:00 a 21:00 y los domingos de 9:00 a 18:00."
            },
            {
              title: "¿Cuentan con servicio de entrega a domicilio?",
              description: "Por el momento vendemos exclusivamente de forma presencial en nuestra tienda física."
            },
            {
              title: "¿Qué métodos de pago aceptan?",
              description: "Aceptamos efectivo y todas las tarjetas de crédito y débito de forma rápida y segura."
            },
            {
              title: "¿Tienen estacionamiento para clientes?",
              description: "Sí, disponemos de espacio de estacionamiento en Calle de la Hispanidad 450."
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="Visítanos"
          title="Encuéntranos en la ciudad"
          description="Ven por tus ingredientes frescos hoy mismo. Estamos esperándote con la mejor atención."
          submitText="Enviar mensaje"
          successText="Gracias, te responderemos muy pronto"
          details={[
            "Calle de la Hispanidad 450",
            "Lun-Sáb: 8-21h | Dom: 9-18h",
            "hola@mercadosaborlatino.com"
          ]}
          imageAlt="Pasillo con frutas y verduras frescas"
          stickerText="Sabor tradicional"
          labels={{
            name: "Nombre completo",
            email: "Correo electrónico",
            date: "Fecha de visita",
            guests: "Personas",
            note: "Consulta o mensaje"
          }}
        />
      </div>
    </>
  );
}
