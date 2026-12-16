// Páginas de Stocka por intención de búsqueda (/stocka/<slug>/).
// Para sumar una página: agregá un objeto a `stockaPages`. Sale sola en el sitemap, el footer y los links de la home.
import { site } from "@/lib/site";
import { facturacionFaq } from "@/content/facturacion";

export type StockaPage = {
    slug: string;
    /** Texto corto para links (footer, home, breadcrumb). */
    navLabel: string;
    title: string;
    description: string;
    /** H1 con las palabras que se buscan en Google: se ve chico, arriba del titular (como en la home). También es el texto de la imagen OG. */
    h1: string;
    /** Titular grande y corto. La palabra "IA" sale con el estilo de marca (cursiva + gradiente). */
    headline: string;
    /** Subtítulo: una o dos frases cortas. */
    intro: string;
    /** Hasta 4: con 4 se arma una grilla de 2 x 2. */
    pains: { title: string; pain: string; solution: string }[];
    painsHeading: string;
    example: {
        heading: string;
        text: string;
        sheetTitle: string;
        rows: { label: string; value: string; tone?: "neg" | "pos" | "warn" }[];
        footnote?: string;
    };
    /** Línea destacada con el estado de una funcionalidad (ej. facturación). */
    note?: { text: string };
    cta: { heading: string; text: string };
    /** Preguntas con `a: null` esperan respuesta (TODO): no se publican ni en la página ni en el JSON-LD. */
    faqs: { q: string; a: string | null }[];
};

const [starter, pro, ultra] = site.stocka.plans;
const { trialDays } = site.stocka;

/* ------------------------------------------------------------------ */
/* Facturación electrónica ARCA                                       */
/* ------------------------------------------------------------------ */

const facturacion: StockaPage = {
    slug: "facturacion-electronica",
    navLabel: "Facturación electrónica ARCA",
    title: "Facturación electrónica ARCA (ex-AFIP) para comercios | Stocka",
    description:
        "Emití Facturas A, B y C de ARCA (ex-AFIP) desde el punto de venta de Stocka, sin cargar dos veces la venta. Incluida en todos los planes. Probalo 30 días gratis.",
    h1: "Facturación electrónica ARCA (ex-AFIP) en tu punto de venta",
    headline: "Cobrá y facturá en un clic, con IA.",
    intro: "Facturas A, B y C de ARCA desde el mismo cobro, sin cargar la venta dos veces. Incluida en todos los planes.",
    painsHeading: "Lo que cambia en tu mostrador",
    pains: [
        {
            title: "Una sola carga por venta",
            pain: "Cobrar en un sistema y volver a cargar la venta en el facturador te duplica el trabajo.",
            solution: "La factura sale del mismo cobro del POS: los ítems y el importe ya están ahí.",
        },
        {
            title: "Datos del cliente sin tipeo",
            pain: "Copiar CUIT, razón social y condición frente al IVA a mano es donde aparecen los errores.",
            solution: "Desde Pro, Stocka consulta el Padrón de ARCA por CUIT o DNI y completa los datos del cliente solo.",
        },
        {
            title: "Tickets del día, facturados juntos",
            pain: "Al final del día quedan Ticket X que hay que pasar a factura uno por uno.",
            solution: "Desde Pro facturás en lote los Ticket X pendientes, y llevás el Libro IVA Compras en el mismo sistema.",
        },
        {
            title: "Todo en el mismo sistema",
            pain: "Tener stock, caja y facturación en herramientas separadas complica los controles.",
            solution: "Venta, stock, caja y factura quedan juntos y auditados en Stocka.",
        },
    ],
    example: {
        heading: "Cómo funciona",
        text: "Una venta de mostrador cobrada en la Caja 2: Stocka registra la venta, descuenta el stock, mueve la caja y emite la factura de ARCA en el mismo paso.",
        sheetTitle: "Venta #4822 · Caja 2",
        rows: [
            { label: "Stock y caja", value: "Se actualizan al cobrar", tone: "pos" },
            { label: "Datos del cliente", value: "Padrón ARCA (desde Pro)" },
            { label: "Factura A, B o C", value: "Emitida desde el POS", tone: "pos" },
        ],
    },
    cta: {
        heading: "Facturá desde tu punto de venta",
        text: `${trialDays} días gratis con todas las funciones, sin cargar tarjeta.`,
    },
    faqs: [
        facturacionFaq,
        {
            q: "¿Qué comprobantes emite?",
            a: "Facturas A, B y C de ARCA (ex-AFIP), emitidas desde el mismo cobro del punto de venta. Para ventas internas también emite Ticket X.",
        },
        {
            q: "¿La facturación electrónica tiene costo extra?",
            a: `No. Viene incluida en todos los planes: ${starter.name} trae ARCA básico y desde ${pro.name} sumás ARCA avanzado con Padrón CUIT/DNI, facturación en lote de Ticket X y Libro IVA Compras.`,
        },
    ],
};

/* ------------------------------------------------------------------ */
/* Ferreterías                                                        */
/* ------------------------------------------------------------------ */

const ferreterias: StockaPage = {
    slug: "ferreterias",
    navLabel: "Sistema para ferreterías",
    title: "Sistema para ferretería: stock, caja y precios | Stocka",
    description:
        "Sistema para ferretería con venta por metro y por kilo, precio gremio y consumidor final, recargo con tarjeta, cuenta corriente y factura ARCA. Probalo 30 días gratis.",
    h1: "Sistema para ferreterías con stock, precios y caja",
    headline: "Tu ferretería, en orden y con IA.",
    intro: "Cable por metro, clavos por kilo, precio gremio y cuenta corriente. Un mostrador que cobra rápido y no pierde un tornillo.",
    painsHeading: "Los problemas de todos los días en una ferretería",
    pains: [
        {
            title: "Venta por fracción",
            pain: "Vendés cable por metro, clavos por kilo y caños por tramo, y el stock en unidades enteras nunca cierra.",
            solution: "Stocka maneja cantidades decimales: vendés 12,5 metros o 1,5 kilos y el stock se descuenta exacto, con alertas de stock mínimo.",
        },
        {
            title: "Precio gremio, consumidor final y tarjeta",
            pain: "Cada cliente paga distinto según si es del gremio, qué producto lleva y con qué medio paga, y el cajero calcula de memoria.",
            solution: "Armás listas de precios con un porcentaje general y excepciones por producto o sucursal, y recargos o descuentos automáticos por medio de pago. El cajero escanea y el precio sale solo.",
        },
        {
            title: "Fiado y cuenta corriente para constructores",
            pain: "Los constructores y plomeros llevan mercadería a cuenta y el cuaderno del fiado no avisa cuándo alguien se pasó.",
            solution: "Cada cliente tiene su cuenta corriente con saldos y pagos, y su lista de precios asignada. Desde el plan Pro sumás límites de crédito por sucursal.",
        },
        {
            title: "Varios cajeros en hora pico",
            pain: "Un sábado a la mañana cobran tres personas a la vez y al cierre nadie sabe de dónde salió la diferencia.",
            solution: "Registrás todas las cajas que quieras y abrís varias a la vez según tu plan. Desde Pro cada turno cierra con arqueo ciego y cualquier faltante le llega como alerta al dueño.",
        },
    ],
    example: {
        heading: "Un ejemplo de mostrador",
        text: "Un plomero del gremio lleva 12,5 metros de cable y 1,5 kilos de clavos y paga con tarjeta en 3 cuotas. Stocka aplica la lista gremio y el recargo de la tarjeta, y descuenta el stock en metros y kilos.",
        sheetTitle: "Venta · Caja 1 · Casa Central",
        rows: [
            { label: "Cable unipolar 2,5 mm", value: "12,5 m" },
            { label: "Clavo 2 pulgadas", value: "1,5 kg" },
            { label: "Lista Gremio", value: "−15 %", tone: "neg" },
            { label: "Tarjeta 3 cuotas", value: "+8 %", tone: "pos" },
            { label: "Stock", value: "Descontado en m y kg" },
        ],
        footnote: "Los porcentajes son de ejemplo: cada ferretería configura los suyos.",
    },
    note: { text: "Facturación electrónica ARCA (ex-AFIP) incluida en todos los planes: emitís Facturas A, B y C desde el mismo cobro del POS." },
    cta: {
        heading: "Ordená tu ferretería esta semana",
        text: `${trialDays} días gratis con todas las funciones y hasta 3 sucursales, sin cargar tarjeta.`,
    },
    faqs: [
        {
            q: "¿Puedo vender cable por metro y clavos por kilo?",
            a: "Sí. Stocka maneja cantidades decimales, así que vendés por metro, kilo o la unidad que uses, y el stock se descuenta exacto.",
        },
        {
            q: "¿Puedo tener precio para el gremio y para consumidor final?",
            a: "Sí. Armás listas de precios con un porcentaje general y excepciones por producto o sucursal, y le asignás a cada cliente la que corresponde. Los recargos o descuentos por medio de pago se aplican solos.",
        },
        {
            q: "¿Cuántos artículos puedo cargar?",
            a: `Depende del plan: ${starter.name} incluye hasta 5.000 productos, ${pro.name} 10.000 y ${ultra.name} 20.000. Ventas, clientes y cajas registradas son ilimitados en todos los planes, y para cambiar precios de muchos artículos a la vez tenés actualización masiva por categoría.`,
        },
        {
            q: "¿Cuánto cuesta para una ferretería?",
            a: `Se paga por cantidad de sucursales: ${starter.name} (${starter.branches.toLowerCase()}) US$ ${starter.monthly}/mes, ${pro.name} (${pro.branches.toLowerCase()}) US$ ${pro.monthly}/mes y ${ultra.name} (${ultra.branches.toLowerCase()}) US$ ${ultra.monthly}/mes, o un 30 % menos pagando por año. Los límites de crédito en cuenta corriente vienen desde el plan Pro.`,
        },
        facturacionFaq,
    ],
};

/* ------------------------------------------------------------------ */
/* Distribuidoras                                                     */
/* ------------------------------------------------------------------ */

const distribuidoras: StockaPage = {
    slug: "distribuidoras",
    navLabel: "Sistema para distribuidoras",
    title: "Sistema para distribuidoras: depósito y precios | Stocka",
    description:
        "Software para distribuidoras con depósito y sucursales: listas de precios por cliente, cuenta corriente con límites, compras, pedidos y transferencias.",
    h1: "Sistema para distribuidoras con depósito y cuenta corriente",
    headline: "Tu distribuidora, ordenada con IA.",
    intro: "Depósito, listas de precios por cliente y cuenta corriente en un solo sistema. Y costos que se actualizan con cada compra.",
    painsHeading: "Lo que se le complica a una distribuidora que crece",
    pains: [
        {
            title: "Un precio distinto para cada tipo de cliente",
            pain: "El almacén de barrio, el mayorista grande y el cliente de mostrador pagan distinto, y mantener esas tablas a mano termina en errores.",
            solution: "Le asignás a cada cliente su lista de precios. Cada venta toma la lista del cliente sin que nadie la elija.",
        },
        {
            title: "Clientes comerciales que compran a cuenta",
            pain: "Los comercios que te compran todas las semanas pagan a fin de mes y el saldo de cada uno vive en una planilla distinta.",
            solution: "Cada cliente tiene su cuenta corriente con saldo, pagos y un límite de crédito por sucursal, para que la deuda de cada cliente tenga un tope.",
        },
        {
            title: "Compras que cambian el costo",
            pain: "Llega mercadería con costos nuevos y el margen se te come porque nadie actualizó el costo de reposición.",
            solution: "Registrás órdenes de compra y recepciones de proveedores, y el costo de reposición se actualiza al recibir. Las reposiciones por garantía de fábrica entran a $ 0.",
        },
        {
            title: "Depósito central que abastece a los locales",
            pain: "La mercadería sale del depósito hacia los locales y nadie sabe qué está viajando ni qué llegó roto.",
            solution: "Las transferencias quedan en tránsito hasta que el destino confirma la recepción, admiten recepción parcial y lo dañado vuelve automáticamente al stock de origen.",
        },
    ],
    example: {
        heading: "Del proveedor al local, con rastro",
        text: "Entra una compra al depósito central con costo nuevo y, el mismo día, sale una parte hacia la sucursal Norte. El local confirma lo que recibió y lo que vino dañado vuelve solo al depósito.",
        sheetTitle: "Recepción y transferencia · Depósito central",
        rows: [
            { label: "Orden de compra", value: "Recibida" },
            { label: "Costo de reposición", value: "Actualizado", tone: "pos" },
            { label: "Transferencia a Sucursal Norte", value: "En tránsito", tone: "warn" },
            { label: "Bultos dañados", value: "Reintegrados al origen", tone: "neg" },
        ],
    },
    note: { text: "Las ventas a tus clientes comerciales salen con Factura A, B o C de ARCA (ex-AFIP) desde el mismo cobro, y desde Pro completás sus datos con el Padrón por CUIT." },
    cta: {
        heading: "Poné en orden tu distribuidora",
        text: `Probá Stocka con depósito y hasta 3 sucursales durante ${trialDays} días, sin cargar tarjeta.`,
    },
    faqs: [
        {
            q: "¿Puedo tener un depósito además de los locales?",
            a: `Sí. Cada depósito o local cuenta como sucursal, con su propio stock, y movés mercadería entre ellos con transferencias que se confirman en destino. ${pro.name} cubre un local más un depósito.`,
        },
        {
            q: "¿Puedo asignarle una lista de precios a cada cliente?",
            a: "Sí. Le asignás a cada cliente su lista de precios y cada venta toma la que le corresponde, sin que el cajero la elija.",
        },
        {
            q: "¿Cómo registro las compras a proveedores?",
            a: `Con órdenes de compra y recepciones (desde ${pro.name}). Al recibir la mercadería se suma el stock y se actualiza el costo de reposición del producto.`,
        },
        {
            q: "¿Qué plan me conviene si tengo depósito y dos locales?",
            a: `Contás tres sucursales, así que entra en ${ultra.name} (${ultra.branches.toLowerCase()}): US$ ${ultra.monthly}/mes, o US$ ${ultra.annual}/mes pagando por año. Si tenés un local y un depósito, alcanza con ${pro.name}: US$ ${pro.monthly}/mes, o US$ ${pro.annual}/mes pagando por año.`,
        },
    ],
};

/* ------------------------------------------------------------------ */
/* Corralones                                                         */
/* ------------------------------------------------------------------ */

const corralones: StockaPage = {
    slug: "corralones",
    navLabel: "Sistema para corralones",
    title: "Sistema para corralón de materiales: stock y caja | Stocka",
    description:
        "Sistema para corralón de materiales: venta por kilo y metro, constructores con cuenta corriente y límite, precios que cambian seguido y caja controlada.",
    h1: "Sistema para corralón de materiales",
    headline: "Del patio a la caja, con IA.",
    intro: "Vendé por bolsa, kilo o metro, actualizá precios por categoría y cerrá la caja sin diferencias.",
    painsHeading: "Lo que pasa en un corralón todos los días",
    pains: [
        {
            title: "Hierro por kilo, malla por metro, cemento por bolsa",
            pain: "Cada material se vende en una unidad distinta y el stock del patio nunca coincide con lo que dice el sistema.",
            solution: "Stocka acepta cantidades decimales en cada producto, así que el stock baja exacto vendas 37,5 kilos de hierro o 4 bolsas de cemento.",
        },
        {
            title: "Listas de precios que vencen rápido",
            pain: "Cuando sube el cemento o el hierro tenés que remarcar cientos de artículos antes de abrir.",
            solution: "Aplicás aumentos porcentuales o fijos a toda una categoría, con redondeo a $ 10 o $ 100 y vista previa del precio viejo y nuevo antes de confirmar.",
        },
        {
            title: "Constructores que llevan a cuenta",
            pain: "La obra retira material toda la semana y el constructor paga cuando cobra el certificado. Sin límite, la deuda crece sola.",
            solution: "Cada constructor tiene su cuenta corriente con saldo y pagos. Desde el plan Pro le ponés un límite de crédito para que la deuda tenga un tope.",
        },
        {
            title: "Plata que sale de la caja para fletes y gastos",
            pain: "Del cajón sale efectivo para el flete, el combustible o una compra chica, y a la noche nadie se acuerda de qué fue.",
            solution: "Cada retiro de caja exige un motivo y los gastos se registran y se descuentan de la caja o cuenta que los paga. Desde el plan Pro sumás gastos recurrentes.",
        },
    ],
    example: {
        heading: "Un retiro para obra",
        text: "Un constructor pasa a buscar material para una obra: hierro por kilo y bolsas de cemento, todo a su cuenta corriente. Stocka descuenta el stock exacto y suma la compra a su saldo, mientras quede dentro del límite que le pusiste.",
        sheetTitle: "Venta a cuenta corriente · Patio",
        rows: [
            { label: "Hierro del 8", value: "37,5 kg" },
            { label: "Cemento x 50 kg", value: "4 bolsas" },
            { label: "Forma de pago", value: "Cuenta corriente" },
            { label: "Límite de crédito", value: "Dentro del límite", tone: "pos" },
        ],
    },
    note: { text: "Las ventas del corralón salen con Factura A, B o C de ARCA (ex-AFIP) desde el mismo cobro, incluida en todos los planes." },
    cta: {
        heading: "Ordená el patio y la caja de tu corralón",
        text: `${trialDays} días de prueba con todas las funciones, sin cargar tarjeta.`,
    },
    faqs: [
        {
            q: "¿Puedo vender hierro por kilo y cemento por bolsa?",
            a: "Sí. Cada producto se vende en la unidad que uses y Stocka acepta cantidades decimales, así que el stock se descuenta exacto en kilos, metros o unidades.",
        },
        {
            q: "¿Cómo actualizo precios cuando aumenta un material?",
            a: "Con el ajuste masivo: elegís una categoría, lista o selección de productos, aplicás el aumento con el redondeo que quieras y revisás el precio viejo y nuevo antes de confirmar.",
        },
        {
            q: "¿Puedo ponerle un límite de crédito a cada constructor?",
            a: "Sí, desde el plan Pro. Cada cliente tiene su cuenta corriente y le asignás un límite de crédito por sucursal.",
        },
    ],
};

/* ------------------------------------------------------------------ */
/* Multi-sucursal                                                     */
/* ------------------------------------------------------------------ */

const multiSucursal: StockaPage = {
    slug: "multi-sucursal",
    navLabel: "Control de stock multi-sucursal",
    title: "Control de stock multi-sucursal para comercios | Stocka",
    description:
        "Control de stock multi-sucursal: catálogo único, stock separado por local, transferencias con confirmación y precios por sucursal. De 1 a 5 locales, o a medida.",
    h1: "Control de stock multi-sucursal",
    headline: "Todas tus sucursales, con IA.",
    intro: "Un solo catálogo, con stock, cajas y precios separados por local. Sin planillas ni llamadas para saber cuánto hay.",
    painsHeading: "Lo que se rompe cuando sumás sucursales",
    pains: [
        {
            title: "El mismo producto cargado tres veces",
            pain: "Cada local da de alta sus artículos a su manera y terminás con tres códigos y tres precios para el mismo tornillo.",
            solution: "El catálogo es único para toda la empresa: cada producto se crea una sola vez y cada sucursal lleva su propio stock de ese producto.",
        },
        {
            title: "Mercadería que viaja sin control",
            pain: "Mandás cajas de un local a otro por teléfono o WhatsApp y nadie puede decir qué salió, qué llegó y qué se perdió en el camino.",
            solution: "Cada transferencia queda en tránsito hasta que el destino confirma lo recibido. Acepta recepción parcial y lo que llega dañado se reintegra solo al origen.",
        },
        {
            title: "Un local con precios distintos",
            pain: "La sucursal del centro tiene otros costos y otros precios, y mantener dos listas por separado es un trabajo aparte.",
            solution: "Partís de una lista general y cargás excepciones por sucursal o por producto. Cada local cobra su precio sin duplicar el catálogo.",
        },
        {
            title: "No saber cómo le va a cada local",
            pain: "Para comparar ventas y cajas entre sucursales tenés que pedir números a cada encargado y armar un resumen a mano.",
            solution: "Desde el panel ves ventas, margen y turnos de caja de todas las sucursales juntas o de a una, y cada caja cierra con su propio arqueo.",
        },
    ],
    example: {
        heading: "Una transferencia, paso a paso",
        text: "Casa Central envía mercadería al Depósito Norte. Mientras viaja figura en tránsito, sin sumar en ningún lado. Cuando el depósito la recibe confirma cantidades, y si algo llegó roto vuelve al stock de Casa Central.",
        sheetTitle: "Transferencia #312",
        rows: [
            { label: "Origen", value: "Casa Central" },
            { label: "Destino", value: "Depósito Norte" },
            { label: "Estado", value: "En tránsito", tone: "warn" },
            { label: "Recepción", value: "Parcial, con diferencias" },
            { label: "Dañado", value: "Vuelve al origen", tone: "neg" },
        ],
    },
    cta: {
        heading: "Sumá sucursales sin perder el control",
        text: `La prueba gratis incluye hasta 3 sucursales durante ${trialDays} días, sin tarjeta.`,
    },
    faqs: [
        {
            q: "¿Cómo se cobra si tengo varias sucursales?",
            a: `Por cantidad de sucursales y depósitos, no por ventas: ${starter.name} cubre ${starter.branches.toLowerCase()}, ${pro.name} ${pro.branches.toLowerCase()} (por ejemplo, un local y un depósito) y ${ultra.name} ${ultra.branches.toLowerCase()}. Si necesitás más, Enterprise se arma a medida.`,
        },
        {
            q: "¿Un depósito cuenta como sucursal?",
            a: "Sí. Cada local o depósito con stock propio cuenta como una sucursal del plan.",
        },
        {
            q: "¿Desde qué plan tengo transferencias entre sucursales?",
            a: `Desde ${pro.name}. Incluye seguimiento en tránsito, recepción parcial y reintegro automático de lo que llega dañado.`,
        },
    ],
};

/* ------------------------------------------------------------------ */
/* Control de caja                                                    */
/* ------------------------------------------------------------------ */

const controlDeCaja: StockaPage = {
    slug: "control-de-caja",
    navLabel: "Control de caja y arqueo ciego",
    title: "Control de caja con arqueo ciego para comercios | Stocka",
    description:
        "Control de caja para comercios: turnos con arqueo ciego, retiros con motivo obligatorio, cierre forzado por supervisor y alertas de faltantes al dueño.",
    h1: "Control de caja con arqueo ciego",
    headline: "Cajas que cierran, con IA.",
    intro: "Turnos, retiros con motivo y arqueo ciego: cada peso tiene una explicación.",
    painsHeading: "Por dónde se escapa la plata del cajón",
    pains: [
        {
            title: "Cierres que siempre cuadran",
            pain: "Si el cajero ve cuánto debería haber, el cierre siempre da justo y los faltantes no aparecen nunca.",
            solution: "Con el arqueo ciego, el cajero declara el efectivo contado sin ver el esperado. La diferencia queda registrada y le llega como alerta al dueño.",
        },
        {
            title: "Retiros sin explicación",
            pain: "Sale efectivo del cajón para pagar un flete o dar vuelto a otra caja y después nadie sabe por qué falta.",
            solution: "Cada retiro exige un motivo y queda asociado al turno y al usuario que lo hizo.",
        },
        {
            title: "Turnos que nadie cierra",
            pain: "Un cajero se va sin cerrar y el siguiente arranca con números mezclados.",
            solution: "El efectivo se hereda de un turno al otro y un supervisor puede forzar el cierre del turno que quedó abierto.",
        },
        {
            title: "Ventas que se borran",
            pain: "Una venta mal cobrada se elimina y con ella desaparece el rastro de lo que pasó.",
            solution: "En Stocka nada se borra: la venta se anula con un contra-asiento que reintegra stock y efectivo, con quién, cuándo y por qué.",
        },
    ],
    example: {
        heading: "Un cierre de turno real",
        text: "La Caja 1 arranca la tarde con el efectivo que dejó el turno mañana, paga un flete con motivo registrado y al cerrar la cajera declara lo que contó. La diferencia aparece sola y el dueño recibe la alerta.",
        sheetTitle: "Turno tarde · Caja 1",
        rows: [
            { label: "Heredado del turno mañana", value: "$ 20.000,00" },
            { label: "Retiro: pago de flete", value: "−$ 5.000,00" },
            { label: "Declarado por la cajera", value: "Arqueo ciego" },
            { label: "Diferencia", value: "−$ 10.000,00", tone: "neg" },
        ],
        footnote: "El arqueo ciego y el turno avanzado están desde el plan Pro.",
    },
    cta: {
        heading: "Cerrá la caja sin sorpresas",
        text: `Probá los turnos con arqueo ciego durante ${trialDays} días, sin cargar tarjeta.`,
    },
    faqs: [
        {
            q: "¿Qué es el arqueo ciego?",
            a: "Es un cierre de caja en el que el cajero informa el efectivo que contó sin ver el monto que esperaba el sistema. Así la diferencia real queda a la vista en lugar de ajustarse al número esperado.",
        },
        {
            q: "¿En qué planes está el arqueo ciego?",
            a: `Desde ${pro.name}. ${starter.name} incluye turnos de caja estándar, con apertura, cierre y retiros con motivo.`,
        },
        {
            q: "¿Cuántas cajas puedo abrir?",
            a: `Podés registrar todas las cajas que quieras. Lo que define el plan es cuántas están abiertas a la vez: 1 en ${starter.name}, 2 en ${pro.name} y 5 en ${ultra.name}.`,
        },
    ],
};

/* ------------------------------------------------------------------ */
/* Cuenta corriente                                                   */
/* ------------------------------------------------------------------ */

const cuentaCorriente: StockaPage = {
    slug: "cuenta-corriente",
    navLabel: "Cuenta corriente de clientes",
    title: "Cuenta corriente de clientes con límite de crédito | Stocka",
    description:
        "Cuenta corriente de clientes integrada al punto de venta: saldos y pagos al día, límites de crédito por sucursal y lista de precios asignada a cada cliente.",
    h1: "Cuenta corriente de clientes en tu punto de venta",
    headline: "El fiado, bajo control con IA.",
    intro: "Cada venta a cuenta y cada pago impactan en el saldo al instante. Chau cuaderno.",
    painsHeading: "Los problemas del fiado de siempre",
    pains: [
        {
            title: "Saldos en el cuaderno",
            pain: "Cada venta a cuenta se anota a mano y el saldo de un cliente depende de quién lo anotó y si lo anotó bien.",
            solution: "La venta a cuenta se registra desde el mismo cobro del POS y el saldo del cliente se actualiza solo, con cada pago descontado.",
        },
        {
            title: "Clientes que se pasan del límite",
            pain: "Sin un tope claro, la deuda de algunos clientes crece hasta que ya es difícil de cobrar.",
            solution: "Desde el plan Pro asignás un límite de crédito a cada cliente por sucursal, para que la deuda tenga un tope claro.",
        },
        {
            title: "Precios especiales difíciles de sostener",
            pain: "Los clientes frecuentes tienen su precio, pero depende de que el cajero se acuerde de aplicarlo.",
            solution: "Le asignás a cada cliente su lista de precios: el precio sale solo al elegir el cliente.",
        },
    ],
    example: {
        heading: "Un cliente frecuente",
        text: "Un cliente con la lista Gremio compra a cuenta durante el mes y paga una parte por transferencia. Stocka le aplica su lista de precios, lleva su saldo frente al límite asignado y registra el pago en la cuenta bancaria donde entró.",
        sheetTitle: "Cuenta corriente · Cliente Gremio",
        rows: [
            { label: "Lista de precios", value: "Gremio (asignada)" },
            { label: "Pago recibido", value: "Transferencia → Banco", tone: "pos" },
            { label: "Saldo", value: "Dentro del límite", tone: "pos" },
        ],
    },
    cta: {
        heading: "Ordená tus cuentas corrientes",
        text: `Clientes ilimitados en todos los planes. Probalo ${trialDays} días gratis, sin tarjeta.`,
    },
    faqs: [
        {
            q: "¿Qué incluye la cuenta corriente en cada plan?",
            a: `${starter.name} lleva saldos y pagos simples. Desde ${pro.name} sumás límites de crédito por sucursal. En todos los planes le asignás a cada cliente su lista de precios.`,
        },
        {
            q: "¿Hay un límite de clientes?",
            a: `No. Los clientes y sus cuentas corrientes son ilimitados en todos los planes, igual que los proveedores desde ${pro.name}.`,
        },
        {
            q: "¿Puedo borrar una venta a cuenta cargada por error?",
            a: "No se borra: se anula con un contra-asiento que corrige el saldo y deja registrado quién la anuló, cuándo y por qué.",
        },
    ],
};

export const stockaPages: StockaPage[] = [
    facturacion,
    ferreterias,
    distribuidoras,
    corralones,
    multiSucursal,
    controlDeCaja,
    cuentaCorriente,
];

export function getStockaPage(slug: string) {
    return stockaPages.find((p) => p.slug === slug);
}

export function stockaPagePath(slug: string) {
    return `/stocka/${slug}/`;
}
