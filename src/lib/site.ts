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
        // Prueba gratis: todas las funciones, sin tarjeta. Cupos de la prueba en `trial`.
        trialDays: 30,
        trial: {
            branches: 3,
            registers: 3,
            users: 10,
            skus: "5.000",
            priceLists: 7,
            tokens: "1.000",
        },
        // Descuento pagando por año (sobre el precio mensual).
        annualDiscountPercent: 30,
        // Recargas de Tokens Stocka (Stocky IA): sin vencimiento, desde US$ 1 cada 1.000 tokens.
        tokenTopUpFrom: 1,
        // Planes vigentes de Stocka v1.4.
        // Precios de referencia en USD (se abonan en ARS vía Mercado Pago a cotización DólarHoy).
        // `monthly: null` identifica a Enterprise (100 % personalizado, sin números ni cupos fijos).
        plans: [
            {
                code: "starter",
                name: "Starter",
                branches: "1 sucursal",
                monthly: 35 as number | null,
                annual: 25 as number | null,
                tokensLabel: "2.500 tokens/mes" as string | null,
                quotasSummary: "1 caja simultánea · 2 usuarios · 5.000 productos" as string | null,
                featured: false,
                profile:
                    "Comercio de mostrador único que digitaliza ventas, stock, ARCA básico, promociones, gastos simples y Stocky IA.",
            },
            {
                code: "pro",
                name: "Pro",
                branches: "Hasta 2 sucursales",
                monthly: 70 as number | null,
                annual: 49 as number | null,
                tokensLabel: "10.000 tokens/mes" as string | null,
                quotasSummary: "2 cajas simultáneas · 6 usuarios · 10.000 productos" as string | null,
                featured: true,
                profile:
                    "Negocio con depósito o hasta 2 locales: suma arqueo ciego, compras, transferencias, Mercado Pago en POS, pedidos y ARCA avanzado.",
            },
            {
                code: "ultra",
                name: "Ultra",
                branches: "Hasta 5 sucursales",
                monthly: 150 as number | null,
                annual: 105 as number | null,
                tokensLabel: "25.000 tokens/mes" as string | null,
                quotasSummary: "5 cajas simultáneas · 20 usuarios · 20.000 productos" as string | null,
                featured: false,
                profile:
                    "Cadenas medianas o distribuidoras con hasta 5 locales, mandos medios, roles a medida reutilizables, SMTP propio y auditoría ilimitada.",
            },
            {
                code: "enterprise",
                name: "Enterprise",
                branches: "A medida",
                monthly: null as number | null,
                annual: null as number | null,
                tokensLabel: null as string | null,
                quotasSummary: null as string | null,
                featured: false,
                profile:
                    "Definimos sucursales, cajas, usuarios, integraciones, tokens Stocky y soporte 100 % adaptados a tu empresa.",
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
