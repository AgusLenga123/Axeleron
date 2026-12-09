// Datos del negocio en un solo lugar: cambiá acá y se actualiza toda la landing.
export const site = {
    name: "Axeliron",
    url: "https://axeliron.com",
    // Descripción de la empresa (metadata por defecto y datos estructurados de la organización).
    description:
        "Axeliron desarrolla tecnología para empresas: Stocka, el ERP y punto de venta con IA para comercios multi-sucursal, callbots y chatbots con IA que atienden 24/7, software a medida y landings que venden.",
    // Servicios de Axeliron. `path` vacío = todavía no tiene página propia.
    services: [
        { name: "Stocka, ERP y punto de venta", path: "/", description: "ERP y punto de venta con IA para comercios multi-sucursal: stock por sucursal, cajas con arqueo ciego y auditoría inmutable." },
        { name: "Callbots con IA", path: "/callbots/", description: "Agentes de voz con IA que atienden, confirman turnos y cobran 24/7, integrados a tu agenda, CRM y WhatsApp." },
        { name: "Chatbots con IA", path: "/chatbots/", description: "Asistentes con IA para WhatsApp, Instagram y la web que responden, agendan y venden 24/7." },
        { name: "Software a medida", path: "", description: "Desarrollo de sistemas, integraciones y automatizaciones a medida de cada empresa." },
        { name: "Landing pages", path: "/landings/", description: "Landing pages de alta conversión: diseño, copy y desarrollo." },
    ],
    keywords: [
        "ERP",
        "ERP para pymes",
        "sistema de stock",
        "punto de venta",
        "Stocka",
        "callbots con IA",
        "agentes de voz con IA",
        "chatbots con IA",
        "chatbot para WhatsApp",
        "software a medida",
        "desarrollo de software",
        "automatización con IA",
        "landing pages",
    ],
    price: 349,
    marketPrice: 1200,
    deliveryDays: 7,
    revisions: 2,
    spotsLeft: 3,
    whatsappNumber: "5491150552525",
    whatsappMessage: "¡Hola Axeliron! Vi su web y quiero mi landing de USD 349. ¿Me cuentan cómo empezamos?",
    calendlyUrl: "https://calendly.com/axeliron/reunion-axeliron-team",
    email: "hola@axeliron.com",
    // Stocka, ERP y punto de venta para comercios multi-sucursal (página principal /)
    stocka: {
        // Video demo: un archivo propio en /public (.mp4/.webm) o una URL de embed
        // (YouTube: https://www.youtube.com/embed/ID, Loom, Vimeo…).
        // Mientras esté vacío se muestra el espacio reservado "Video demo".
        demoVideoUrl: "/videos/stocka.mp4",
        // Portada del video (cuadro del producto) que se ve antes de darle play.
        demoVideoPoster: "/videos/stocka-poster.jpg",
        whatsappMessage: "¡Hola Axeliron! Vi su web y me interesa Stocka, el ERP y punto de venta. ¿Me cuentan los planes?",
        // Accesos directos a la app. El botón "Iniciar prueba GRATIS" lleva al ERP
        // (salvo que NEXT_PUBLIC_APP_REGISTER_URL indique otra URL, ver src/lib/trial.ts).
        erpUrl: "https://erp.stocka.axeliron.com/",
        posUrl: "https://pos.stocka.axeliron.com/",
        // Planes: se paga por sucursal. monthly/annual en US$ por mes (annual = precio mensual pagando por año).
        // null = "A convenir". credits = créditos mensuales de Stocky (IA).
        plans: [
            {
                name: "Starter",
                branches: "1 sucursal",
                monthly: 39 as number | null,
                annual: 32 as number | null,
                credits: "100",
                featured: false,
                profile: "Negocio barrial o ferretería de mostrador único que digitaliza ventas, stock e IA operativa.",
            },
            {
                name: "Pro",
                branches: "Hasta 3 sucursales",
                monthly: 95 as number | null,
                annual: 79 as number | null,
                credits: "250",
                featured: true,
                profile: "Local comercial con depósito o negocio con hasta 3 sucursales. Control formal de compras y egresos.",
            },
            {
                name: "Ultra",
                branches: "Hasta 10 sucursales",
                monthly: 199 as number | null,
                annual: 165 as number | null,
                credits: "500",
                featured: false,
                profile: "Cadenas medianas o distribuidoras con mandos medios, auditoría estricta y roles específicos.",
            },
            {
                name: "Enterprise",
                branches: "+10 sucursales",
                monthly: null as number | null,
                annual: null as number | null,
                credits: "1.500+",
                featured: false,
                profile: "Grandes redes comerciales o franquicias. Contratación asistida mediante contacto comercial.",
            },
        ],
    },
    // Servicio de chatbots (página /chatbots)
    chatbots: {
        pilotWeeks: 2,
        whatsappMessage: "¡Hola Axeliron! Vi su web y me interesa un chatbot con IA para mi negocio. ¿Me cuentan cómo funciona?",
    },
    // Servicio de callbots (página /callbots)
    callbots: {
        pilotWeeks: 2,
        whatsappMessage: "¡Hola Axeliron! Vi su web y me interesa un callbot con IA para mi negocio. ¿Me cuentan cómo funciona?",
    },
};

export function whatsappLink(message: string = site.whatsappMessage) {
    return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappHref = whatsappLink();

export function currentMonth() {
    return new Date().toLocaleDateString("es-AR", { month: "long" });
}
