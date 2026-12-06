"use client";

import { BarChart3, CalendarCheck, Headset, MessagesSquare, Plug, Search, ShoppingBag, Users } from "lucide-react";
import { site } from "@/lib/site";
import { Serif } from "@/components/landing/ui";
import { UseCases, type UseCase } from "@/components/callbots/UseCases";
import { CallProcess, type ProcessStep } from "@/components/callbots/CallProcess";
import { CallPricing, type PriceItem } from "@/components/callbots/CallPricing";

// Contenido de la página /chatbots sobre las mismas secciones que /callbots.

const cases: UseCase[] = [
    {
        icon: ShoppingBag,
        title: "Ventas por chat",
        text: "Responde precios y stock, recomienda productos y manda el link de pago. Vende mientras dormís.",
        tags: ["Ecommerce", "Indumentaria", "Comercios"],
    },
    {
        icon: CalendarCheck,
        title: "Turnos y reservas",
        text: "Ofrece horarios libres, reserva, reprograma y manda recordatorios. Menos ida y vuelta, menos ausencias.",
        tags: ["Clínicas", "Estética", "Restaurantes"],
    },
    {
        icon: Users,
        title: "Calificación de leads",
        text: "Contesta cada consulta al instante, hace las preguntas clave y le pasa a tu vendedor solo los interesados.",
        tags: ["Inmobiliarias", "Educación", "Servicios"],
    },
    {
        icon: Headset,
        title: "Soporte y preguntas frecuentes",
        text: "Resuelve las consultas repetidas y deriva a una persona, con todo el contexto, cuando el caso lo necesita.",
        tags: ["Soporte", "Internet", "Postventa"],
    },
];

const steps: ProcessStep[] = [
    {
        day: "Día 1",
        icon: Search,
        title: "Diagnóstico",
        text: "Vemos qué consultas te llegan más y por qué canal. Elegimos juntos por dónde arrancar.",
    },
    {
        day: "Semana 1",
        icon: MessagesSquare,
        title: "Conversación + tono",
        text: "Cargamos la info de tu negocio y definimos qué responde solo y cuándo deriva a tu equipo.",
    },
    {
        day: `Semana ${site.chatbots.pilotWeeks}`,
        icon: Plug,
        title: "Integración + pruebas",
        text: "Lo conectamos a WhatsApp, Instagram o tu web, y a tu agenda o CRM. Lo probamos con casos reales.",
    },
    {
        day: "Piloto",
        icon: BarChart3,
        title: "En línea, resultados medidos",
        text: "Medimos consultas resueltas, ventas y derivaciones. Ajustamos y escalamos sobre lo que funciona.",
    },
];

const included = [
    "Diseño de la conversación",
    "Tono a medida de tu marca",
    "WhatsApp, Instagram o chat web",
    "Integración con agenda, stock o CRM",
    "Derivación a tu equipo con contexto",
    "Historial y reporte mensual",
    "Ajustes continuos según resultados",
    "Soporte por WhatsApp",
];

const model: PriceItem[] = [
    { label: "Implementación", detail: "Pago único", text: "Diseño, integración y puesta en marcha de tu chatbot." },
    { label: "Uso mensual", detail: "Según conversaciones", text: "Pagás por el volumen real de mensajes, sin costos fijos inflados." },
];

export function ChatUseCases() {
    return (
        <UseCases
            items={cases}
            title={
                <>
                    Los mensajes que hoy te sacan tiempo, <Serif className="text-brand">respondidos solos.</Serif>
                </>
            }
        />
    );
}

export function ChatProcess() {
    return (
        <CallProcess
            steps={steps}
            title={
                <>
                    Tu chatbot en línea en <Serif className="text-brand">{site.chatbots.pilotWeeks} semanas.</Serif>
                </>
            }
        />
    );
}

export function ChatPricing() {
    return (
        <CallPricing
            included={included}
            model={model}
            product="Chatbot a medida"
            subtitle="Cada negocio tiene un volumen distinto de mensajes. Por eso cotizamos a medida, con números claros desde la primera reunión."
            pilotText="Un volumen acotado de conversaciones reales para que veas los resultados antes de escalar."
        />
    );
}
