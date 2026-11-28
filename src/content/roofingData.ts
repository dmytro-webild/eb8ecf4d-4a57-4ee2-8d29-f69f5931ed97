export interface ServiceItem {
  id: string;
  titleEn: string;
  titleEs: string;
  descEn: string;
  descEs: string;
  iconName: string;
  badgeEn?: string;
  badgeEs?: string;
}

export interface WhyChooseItem {
  id: string;
  titleEn: string;
  titleEs: string;
  descEn: string;
  descEs: string;
  iconName: string;
}

export interface HowItWorksStep {
  step: number;
  titleEn: string;
  titleEs: string;
  descEn: string;
  descEs: string;
  detailEn: string;
  detailEs: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  locationEn: string;
  locationEs: string;
  rating: number;
  quoteEn: string;
  quoteEs: string;
  serviceEn: string;
  serviceEs: string;
  date: string;
}

export interface FaqItem {
  id: string;
  questionEn: string;
  questionEs: string;
  answerEn: string;
  answerEs: string;
}

export interface ServiceAreaCity {
  name: string;
  state: string;
  zipCodes: string[];
  descriptionEn: string;
  descriptionEs: string;
  etaMinutes: string;
}

export const COMPANY_INFO = {
  nameEn: "Springfield Roof Repair Co.",
  nameEs: "Reparación de Techos Springfield",
  taglineEn: "Licensed, Insured & Local Family-Owned Roof Repair Specialists",
  taglineEs: "Especialistas Licenciados, Asegurados y de Propiedad Familiar",
  phoneDisplay: "(703) 555-ROOF",
  phoneRaw: "7035557663",
  phoneFormatted: "(703) 555-7663",
  email: "info@springfieldroofrepair.com",
  address: "6800 Backlick Rd, Springfield, VA 22150",
  hoursEn: "Mon – Sat: 7:00 AM – 7:00 PM (24/7 Emergency Service)",
  hoursEs: "Lun – Sáb: 7:00 AM – 7:00 PM (Emergencias 24/7)",
  license: "VA State License #2705184920 · Insured ($2M Liability)",
  ratingScore: "4.9",
  reviewCount: "185+",
  heroImage: "https://images.pexels.com/photos/19089540/pexels-photo-19089540.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  heroImageAlt: "Professional roofer inspecting and repairing shingles on a house roof in Springfield VA",
  inspectionImage: "https://images.pexels.com/photos/8853496/pexels-photo-8853496.jpeg?auto=compress&cs=tinysrgb&w=1200",
  workerImage: "https://images.pexels.com/photos/220887/pexels-photo-220887.jpeg?auto=compress&cs=tinysrgb&w=1200"
};

export const SERVICES: ServiceItem[] = [
  {
    id: "leak-repair",
    titleEn: "Roof Leak Repair",
    titleEs: "Reparación de Fugas en el Techo",
    descEn: "Fast pinpoint leak location and permanent sealing for roof leaks around chimneys, skylights, pipe boots, and flashing.",
    descEs: "Detección rápida de fugas y sellado permanente alrededor de chimeneas, tragaluces y tapajuntas de ventilación.",
    iconName: "Droplets",
    badgeEn: "Emergency 24/7",
    badgeEs: "Emergencia 24/7"
  },
  {
    id: "roof-replacement",
    titleEn: "Roof Replacement",
    titleEs: "Reemplazo Completo de Techo",
    descEn: "Complete tear-off and installation of high-grade architectural shingles, metal roofs, and asphalt roofing systems with written warranty.",
    descEs: "Reemplazo total e instalación de tejas arquitectónicas de alta resistencia y techos metálicos con garantía por escrito.",
    iconName: "Home",
    badgeEn: "Warranty Included",
    badgeEs: "Garantía Incluida"
  },
  {
    id: "storm-damage",
    titleEn: "Storm Damage Repair",
    titleEs: "Reparación por Daños de Tormenta",
    descEn: "Urgent response for severe wind damage, fallen tree branches, hail punctures, emergency tarping, and insurance claim paperwork.",
    descEs: "Respuesta urgente para tejas voladas por el viento, ramas caídas, granizo, lona de emergencia y trámite de seguros.",
    iconName: "CloudLightning",
    badgeEn: "Insurance Friendly",
    badgeEs: "Ayuda con Seguros"
  },
  {
    id: "shingle-repair",
    titleEn: "Shingle Repair",
    titleEs: "Reparación y Reemplazo de Tejas",
    descEn: "Precision repair of cracked, curling, missing, or storm-loosened asphalt shingles to restore your roof's curb appeal and barrier.",
    descEs: "Reparación precisa de tejas sueltas, rotas o levantadas para restaurar la apariencia y protección de su propiedad.",
    iconName: "Layers"
  },
  {
    id: "flat-roof",
    titleEn: "Flat Roof Repair",
    titleEs: "Reparación de Techos Planos",
    descEn: "Specialized repair and leak sealing for residential & commercial flat roofs including TPO, EPDM, torch-down, and rubber membranes.",
    descEs: "Reparación especializada y sellado contra agua para techos planos residenciales y comerciales (TPO, EPDM, membrana).",
    iconName: "Square"
  },
  {
    id: "gutter-maintenance",
    titleEn: "Gutter Repair & Cleaning",
    titleEs: "Reparación y Mantenimiento de Canaletas",
    descEn: "Seamless gutter repair, guard installation, downspout clearing, and alignment to protect your foundation from water overflow.",
    descEs: "Instalación y reparación de canaletas sin uniones, colocación de rejillas protectoras y desobstrucción de bajantes.",
    iconName: "Wrench"
  },
  {
    id: "free-inspection",
    titleEn: "Free Roof Inspection",
    titleEs: "Inspección Gratuita de Techo",
    descEn: "100% free multi-point roof & attic check with clear photo reporting, structural assessment, and zero obligation estimate.",
    descEs: "Evaluación exhaustiva 100% gratuita de su techo y ático con reporte fotográfico y presupuesto sin compromiso.",
    iconName: "Search",
    badgeEn: "100% Free",
    badgeEs: "100% Gratis"
  }
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: "licensed",
    titleEn: "Licensed & Insured",
    titleEs: "Licenciados y Asegurados",
    descEn: "Fully licensed in the state of Virginia with $2M liability insurance for total protection of your home and property.",
    descEs: "Licencia vigente en Virginia y seguro de responsabilidad por $2,000,000 para la máxima protección de su hogar.",
    iconName: "ShieldCheck"
  },
  {
    id: "family-owned",
    titleEn: "Local & Family-Owned",
    titleEs: "Empresa Familiar Local",
    descEn: "Based right here in Springfield, VA. We treat every home as if it belonged to our own family members.",
    descEs: "Basados en Springfield, VA. Tratamos cada casa y cada techo con la misma dedicación que le daríamos a nuestra propia familia.",
    iconName: "Heart"
  },
  {
    id: "fast-response",
    titleEn: "Fast Response & 24/7",
    titleEs: "Respuesta Rápida y Servicio 24/7",
    descEn: "Immediate dispatch for emergency roof leaks and storm damage. We show up fast when you need us most.",
    descEs: "Despacho inmediato para emergencias de filtraciones y daños por tormentas. Llegamos rápido cuando más nos necesita.",
    iconName: "Clock"
  },
  {
    id: "free-estimates",
    titleEn: "100% Free Estimates",
    titleEs: "Presupuestos Gratuitos",
    descEn: "Upfront transparent pricing with detailed itemized costs. No hidden fees, no sales tricks, no obligation.",
    descEs: "Precios transparentes sin costos ocultos. Le brindamos una cotización detallada por escrito sin ningún compromiso.",
    iconName: "Calculator"
  },
  {
    id: "warranty",
    titleEn: "Warranty on All Work",
    titleEs: "Garantía en Todo el Trabajo",
    descEn: "Written workmanship and material warranties backed by leading manufacturers so you can rest easy for years.",
    descEs: "Garantía escrita en mano de obra y materiales para su total tranquilidad durante años.",
    iconName: "Award"
  },
  {
    id: "five-stars",
    titleEn: "5-Star Rated Service",
    titleEs: "Reseñas de 5 Estrellas",
    descEn: "Trusted by hundreds of Springfield homeowners. Fluent bilingual communication in English and Spanish.",
    descEs: "Más de 180 opiniones de 5 estrellas en Virginia. Atendemos fluidamente en inglés y español.",
    iconName: "Star"
  }
];

export const HOW_IT_WORKS: HowItWorksStep[] = [
  {
    step: 1,
    titleEn: "Call For a Free Inspection",
    titleEs: "Llama para una Inspección Gratuita",
    descEn: "Reach out via phone at (703) 555-ROOF or submit a quick request online. We schedule a prompt visit at your convenience.",
    descEs: "Contáctanos por teléfono al (703) 555-ROOF o llena el formulario. Agendamos una visita rápida en el horario que prefieras.",
    detailEn: "Same-day inspection available for urgent leaks",
    detailEs: "Disponible inspección el mismo día para fugas urgentes"
  },
  {
    step: 2,
    titleEn: "Get a Clear Written Estimate",
    titleEs: "Recibe un Presupuesto Claro y por Escrito",
    descEn: "We inspect your roof, capture high-res photos, explain the exact problem, and present a fair, transparent price quote.",
    descEs: "Revisamos su techo, tomamos fotos claras, explicamos el problema exacto y le entregamos un presupuesto detallado sin presión.",
    detailEn: "No pressure & zero hidden fees",
    detailEs: "Sin presiones ni cargos ocultos"
  },
  {
    step: 3,
    titleEn: "Fast Repair & Clean Up",
    titleEs: "Reparación Rápida y Limpieza Total",
    descEn: "Our experienced crew fixes your roof using premium materials, tests the seal, and cleans up every nail and debris.",
    descEs: "Nuestro equipo calificado repara su techo con materiales de primera calidad, prueba la protección y deja su patio impeclable.",
    detailEn: "Property protected & spotless cleanup",
    detailEs: "Propiedad protegida y patio 100% limpio"
  }
];

export const SERVICE_AREAS: ServiceAreaCity[] = [
  {
    name: "Springfield",
    state: "VA",
    zipCodes: ["22150", "22151", "22152", "22153"],
    descriptionEn: "Primary Headquarters. Express 15 to 30-minute emergency response.",
    descriptionEs: "Sede principal. Respuesta de emergencia en 15 a 30 minutos.",
    etaMinutes: "15-30 min"
  },
  {
    name: "Alexandria",
    state: "VA",
    zipCodes: ["22304", "22310", "22312", "22315"],
    descriptionEn: "Serving Kingstowne, Rose Hill, Landmark, and Alexandria West.",
    descriptionEs: "Atendiendo Kingstowne, Rose Hill, Landmark y Alexandria Oeste.",
    etaMinutes: "20-30 min"
  },
  {
    name: "Annandale",
    state: "VA",
    zipCodes: ["22003"],
    descriptionEn: "Fast service for residential shingles and emergency leak repair.",
    descriptionEs: "Servicio rápido para casas residenciales y fugas de emergencia.",
    etaMinutes: "20-35 min"
  },
  {
    name: "Burke",
    state: "VA",
    zipCodes: ["22015"],
    descriptionEn: "Comprehensive roof inspections and storm damage recovery.",
    descriptionEs: "Inspección completa de techos y reparaciones por tormentas.",
    etaMinutes: "15-25 min"
  },
  {
    name: "Fairfax",
    state: "VA",
    zipCodes: ["22030", "22031", "22032", "22033"],
    descriptionEn: "Full roof replacements, skylight sealing, and gutter repair.",
    descriptionEs: "Reemplazo de techos, tragaluces y reparación de canaletas.",
    etaMinutes: "25-35 min"
  },
  {
    name: "Woodbridge",
    state: "VA",
    zipCodes: ["22191", "22192", "22193"],
    descriptionEn: "Prince William County coverage for leak repair & replacements.",
    descriptionEs: "Cobertura en el condado de Prince William para techos y fugas.",
    etaMinutes: "25-40 min"
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "review-1",
    name: "Carlos R.",
    locationEn: "Springfield, VA",
    locationEs: "Springfield, VA",
    rating: 5,
    quoteEn: "A heavy thunderstorm damaged our roof shingles and caused a ceiling leak in our living room. Springfield Roof Repair came out in under 2 hours, tarped the roof, and repaired it perfectly. Honest pricing and friendly bilingual staff!",
    quoteEs: "Una fuerte tormenta dañó varias tejas y causó una fuga en la sala. ¡Springfield Roof Repair llegó en menos de 2 horas! Colocaron una lona de emergencia y repararon todo perfectamente al día siguiente. ¡Precios honestos y excelente atención en español!",
    serviceEn: "Emergency Leak & Shingle Repair",
    serviceEs: "Reparación de Fugas y Tejas de Emergencia",
    date: "2 weeks ago"
  },
  {
    id: "review-2",
    name: "Sarah & David M.",
    locationEn: "Alexandria, VA",
    locationEs: "Alexandria, VA",
    rating: 5,
    quoteEn: "We needed a full roof replacement after 20 years. They gave us a clear written estimate with no hidden fees, helped us choose durable architectural shingles, and completed the job in a single day. Cleaned up every single nail!",
    quoteEs: "Necesitábamos cambiar el techo después de 20 años. Nos dieron un presupuesto claro por escrito sin cargos ocultos, nos ayudaron a elegir tejas de excelente calidad y terminaron todo en un solo día. Recogieron hasta el último clavo del patio.",
    serviceEn: "Full Roof Replacement",
    serviceEs: "Reemplazo Completo de Techo",
    date: "1 month ago"
  },
  {
    id: "review-3",
    name: "Javier T.",
    locationEn: "Burke, VA",
    locationEs: "Burke, VA",
    rating: 5,
    quoteEn: "Top notch local roofing company! Honest assessment—they fixed a small flashing leak around our chimney instead of pushing an expensive total roof replacement. Truly a family business with great integrity.",
    quoteEs: "¡La mejor empresa de techos en el área! Evaluaron el problema con total honestidad: arreglaron una fuga pequeña en el tragaluz en lugar de vendernos un reemplazo costoso. Realmente una empresa familiar con gran integridad.",
    serviceEn: "Chimney Flashing Leak Repair",
    serviceEs: "Reparación de Tapajuntas de Chimenea",
    date: "3 weeks ago"
  }
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-cost",
    questionEn: "How much does a roof repair cost in Springfield, VA?",
    questionEs: "¿Cuánto cuesta reparar un techo en Springfield, VA?",
    answerEn: "Roof repair costs depend on the severity of the leak and materials required. Minor leak repairs and shingle replacements typically range from $250 to $900. Larger structural or storm damage repairs are quoted transparently. We provide 100% free written estimates before any work begins.",
    answerEs: "El costo depende de la gravedad de la fuga y los materiales. Reparaciones menores de fugas y tejas suelen oscilar entre $250 y $900. Brindamos inspecciones y presupuestos escritos 100% gratuitos y sin compromiso antes de iniciar cualquier trabajo."
  },
  {
    id: "faq-time",
    questionEn: "How long does a roof repair or replacement take?",
    questionEs: "¿Cuánto tiempo toma la reparación o el reemplazo del techo?",
    answerEn: "Most standard roof leak repairs and shingle replacements are completed in just 2 to 4 hours. Full roof replacement projects for standard residential homes are typically finished in 1 to 2 days.",
    answerEs: "La mayoría de las reparaciones de fugas y reemplazo de tejas se completan en 2 a 4 horas. Los proyectos de reemplazo completo de techo para casas residenciales generalmente toman de 1 a 2 días."
  },
  {
    id: "faq-emergency",
    questionEn: "Do you offer 24/7 emergency repair services?",
    questionEs: "¿Ofrecen servicios de reparación de emergencia las 24 horas?",
    answerEn: "Yes! We have an emergency dispatch team available 24/7 for severe roof leaks, wind damage, and fallen tree limbs. We perform immediate emergency tarping to protect your interior.",
    answerEs: "¡Sí! Contamos con un equipo de despacho de emergencia disponible las 24 horas, los 7 días de la semana para fugas severas, daños por viento y ramas caídas con instalación de lonas protectoras."
  },
  {
    id: "faq-insurance",
    questionEn: "Do you work with home insurance companies?",
    questionEs: "¿Trabajan con las empresas de seguros de hogar?",
    answerEn: "Yes, we work directly with major homeowners insurance providers. We provide line-item storm damage reports, detailed photo evidence, and meet your insurance adjuster on-site to help maximize your claim.",
    answerEs: "Sí, trabajamos directamente con las principales aseguradoras. Proporcionamos reportes detallados con fotos y nos reunimos con el ajustador de seguros en su casa para respaldar su reclamo."
  }
];
