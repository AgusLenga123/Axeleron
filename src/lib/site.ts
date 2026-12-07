// Datos del negocio en un solo lugar: cambiá acá y se actualiza toda la landing.
export const site = {
    name: "Axeliron",
    price: 349,
    marketPrice: 1200,
    deliveryDays: 7,
    revisions: 2,
    spotsLeft: 3,
    whatsappNumber: "5491150552525",
    whatsappMessage: "¡Hola Axeliron! Vi su web y quiero mi landing de USD 349. ¿Me cuentan cómo empezamos?",
    calendlyUrl: "https://calendly.com/axeliron/reunion-axeliron-team",
    email: "hola@axeliron.com",
    // Stocka, el ERP con IA (página principal /)
    stocka: {
        // Video demo: un archivo propio en /public (.mp4/.webm) o una URL de embed
        // (YouTube: https://www.youtube.com/embed/ID, Loom, Vimeo…).
        // Mientras esté vacío se muestra el espacio reservado "Video demo".
        demoVideoUrl: "/videos/stocka.mp4",
        whatsappMessage: "¡Hola Axeliron! Vi su web y me interesa Stocka, el ERP con IA. ¿Me cuentan los planes?",
        // Planes de contratación. price: número en USD por mes, o null para mostrar "Consultar".
        plans: [
            {
                name: "Inicial",
                description: "Para ordenar tu negocio desde el día uno.",
                price: null as number | null,
                featured: false,
                features: ["1 sucursal", "Hasta 2 usuarios", "Stock, ventas y caja", "Asistente IA"],
            },
            {
                name: "Pyme",
                description: "Para equipos que venden todos los días.",
                price: null as number | null,
                featured: true,
                features: ["Hasta 3 sucursales", "Hasta 10 usuarios", "Todos los módulos", "IA con alertas y predicciones", "Soporte prioritario"],
            },
            {
                name: "Empresa",
                description: "Para operaciones grandes o a medida.",
                price: null as number | null,
                featured: false,
                features: ["Sucursales y usuarios ilimitados", "Integraciones a medida", "Onboarding dedicado"],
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
