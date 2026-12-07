// Páginas de Stocka por intención de búsqueda (/stocka/<slug>/).
// Para sumar una página: agregá un objeto a `stockaPages`. Sale sola en el sitemap, el footer y los links de la home.
import { site } from "@/lib/site";
import { FACTURACION_LANZAMIENTO, facturacionDisponible, facturacionFaq } from "@/content/facturacion";

export type StockaPage = {
    slug: string;
    /** Texto corto para links (footer, home, breadcrumb). */
    navLabel: string;
    title: string;
    description: string;
    h1: string;
    /** Muestra el badge "Próximamente" al lado del H1. */
    comingSoon?: boolean;
    intro: string;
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
    note?: { text: string; comingSoon: boolean };
    cta: { heading: string; text: string };
    /** Formulario de lista de espera en lugar del CTA principal. */
    waitlist?: boolean;
    /** Preguntas con `a: null` esperan respuesta (TODO): no se publican ni en la página ni en el JSON-LD. */
    faqs: { q: string; a: string | null }[];
};

const [starter, pro, ultra] = site.stocka.plans;
const cuando = FACTURACION_LANZAMIENTO ? `Sale ${FACTURACION_LANZAMIENTO}` : "Sale próximamente";

/* ------------------------------------------------------------------ */
/* Facturación electrónica: dos versiones, según FEATURES             */
/* ------------------------------------------------------------------ */

const facturacionProximamente: StockaPage = {
    slug: "facturacion-electronica",
    navLabel: "Facturación electrónica AFIP/ARCA",
    title: "Facturación electrónica AFIP para comercios (próximamente) | Stocka",
    description:
        "Próximamente: Facturas A, B y C de AFIP/ARCA desde el punto de venta de Stocka. Hoy ya podés empezar con stock, caja y POS. Sumate a la lista de espera.",
    h1: "Facturación electrónica AFIP/ARCA integrada a tu punto de venta",
    comingSoon: true,
    intro: "Estamos terminando la integración de Stocka con AFIP/ARCA para que emitas Facturas A, B y C desde el mismo cobro del POS, sin cargar la venta dos veces. Mientras tanto, Stocka emite Ticket X interno y podés seguir usando tu facturador actual.",
    painsHeading: "Lo que va a cambiar en tu mostrador",
    pains: [
        {
            title: "Una sola carga por venta",
            pain: "Hoy cobrás en un sistema y después volvés a cargar la misma venta en el facturador.",
            solution: "Con la integración, la factura sale del mismo cobro del POS: los ítems y el importe ya están ahí.",
        },
        {
            title: "Menos errores de tipeo",
            pain: "Copiar importes y datos del cliente a mano entre dos pantallas es donde aparecen las diferencias.",
            solution: "La factura toma los datos de la venta registrada en Stocka, sin copiarlos de un lado a otro.",
        },
        {
            title: "Arrancar hoy, sin esperar",
            pain: "No querés frenar el orden de tu stock y tus cajas hasta que salga la facturación.",
            solution: "Podés empezar ya con stock, caja y POS: Stocka emite Ticket X interno y seguís facturando con tu sistema actual hasta el lanzamiento.",
        },
    ],
    example: {
        heading: "Cómo es hoy y cómo va a ser",
        text: "Una venta de mostrador cobrada en la Caja 2. Hoy Stocka registra la venta, descuenta el stock y emite el Ticket X; la factura la hacés aparte. Con la integración, ese mismo cobro va a emitir la factura.",
        sheetTitle: "Venta #4822 · Caja 2",
        rows: [
            { label: "Stock y caja", value: "Se actualizan al cobrar", tone: "pos" },
            { label: "Comprobante hoy", value: "Ticket X interno" },
            { label: "Factura A, B o C", value: "Próximamente", tone: "warn" },
        ],
        // TODO: sumar detalles técnicos confirmados (CAE, puntos de venta, notas de crédito, contingencias, etc.).
    },
    cta: {
        heading: "Avisame cuando salga",
        text: "Dejanos tus datos y te avisamos apenas esté disponible. Sin compromiso.",
    },
    waitlist: true,
    faqs: [
        facturacionFaq,
        {
            q: "¿Cuándo sale la facturación electrónica?",
            a: `${cuando}. Si te anotás en la lista de espera, te avisamos apenas esté disponible.`,
        },
        {
            q: "¿Puedo usar Stocka mientras tanto?",
            a: "Sí. Podés empezar hoy con stock por sucursal, cajas con arqueo ciego y el punto de venta. Stocka emite Ticket X interno y seguís facturando con tu sistema actual hasta el lanzamiento.",
        },
        {
            q: "¿Qué comprobantes va a emitir?",
            // TODO: confirmar si incluye notas de crédito/débito y otros comprobantes.
            a: "Facturas A, B y C de AFIP/ARCA, emitidas desde el mismo cobro del punto de venta.",
        },
        {
            // TODO: completar si la facturación electrónica tiene costo extra o viene incluida (y en qué planes).
            q: "¿La facturación electrónica tiene costo extra?",
            a: null,
        },
    ],
};

// TODO: revisar esta versión el día del lanzamiento (detalles técnicos, planes, condiciones).
const facturacionDisponiblePage: StockaPage = {
    ...facturacionProximamente,
    title: "Facturación electrónica AFIP para comercios | Stocka",
    description:
        "Emití Facturas A, B y C de AFIP/ARCA desde el punto de venta de Stocka, sin cargar dos veces la venta. Con stock por sucursal y cajas con arqueo ciego.",
    comingSoon: false,
    intro: "Con Stocka emitís Facturas A, B y C de AFIP/ARCA desde el mismo cobro del POS, sin cargar la venta dos veces. La venta, el stock, la caja y la factura quedan en un solo sistema.",
    painsHeading: "Lo que cambia en tu mostrador",
    pains: [
        {
            title: "Una sola carga por venta",
            pain: "Cobrar en un sistema y volver a cargar la venta en el facturador te duplica el trabajo.",
            solution: "La factura sale del mismo cobro del POS: los ítems y el importe ya están ahí.",
        },
        {
            title: "Menos errores de tipeo",
            pain: "Copiar importes y datos del cliente a mano entre dos pantallas genera diferencias.",
            solution: "La factura toma los datos de la venta registrada en Stocka, sin copiarlos de un lado a otro.",
        },
        {
            title: "Todo en el mismo sistema",
            pain: "Tener stock, caja y facturación en herramientas separadas complica los controles.",
            solution: "Venta, stock, caja y factura quedan juntos y auditados en Stocka.",
        },
    ],
    example: {
        heading: "Cómo funciona",
        text: "Una venta de mostrador cobrada en la Caja 2: Stocka registra la venta, descuenta el stock, mueve la caja y emite la factura en el mismo paso.",
        sheetTitle: "Venta #4822 · Caja 2",
        rows: [
            { label: "Stock y caja", value: "Se actualizan al cobrar", tone: "pos" },
            { label: "Factura A, B o C", value: "Emitida desde el POS", tone: "pos" },
        ],
    },
    cta: {
        heading: "Facturá desde tu punto de venta",
        text: "Probá Stocka con todas las funcionalidades y hasta 3 sucursales, sin cargar tarjeta.",
    },
    waitlist: false,
    faqs: [
        facturacionFaq,
        {
            q: "¿Qué comprobantes emite?",
            // TODO: confirmar el listado de comprobantes al lanzar.
            a: "Facturas A, B y C de AFIP/ARCA, emitidas desde el mismo cobro del punto de venta.",
        },
        {
            // TODO: completar si la facturación electrónica tiene costo extra o viene incluida (y en qué planes).
            q: "¿La facturación electrónica tiene costo extra?",
            a: null,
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
        "Sistema para ferretería con venta por metro y por kilo, precio gremio y consumidor final, recargo con tarjeta y cuenta corriente. Probalo 14 días gratis.",
    h1: "Sistema para ferretería con stock, precios y caja bajo control",
    intro: "Stocka es el software para ferretería pensado para el mostrador real: cable que se corta por metro, clavos que se pesan, el plomero que compra a precio gremio y lleva a cuenta, y tres cajeros cobrando a la vez un sábado a la mañana. Un programa de stock para ferretería que además cobra, controla la caja y deja todo auditado.",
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
            solution: "Cada cliente tiene su cuenta corriente con saldos y pagos. Desde el plan Pro sumás límites de crédito y listas de precios automáticas por segmento.",
        },
        {
            title: "Varios cajeros en hora pico",
            pain: "Un sábado a la mañana cobran tres personas a la vez y al cierre nadie sabe de dónde salió la diferencia.",
            solution: "Abrís todas las cajas que necesites sin pagar licencias por usuario. Cada turno cierra con arqueo ciego y cualquier faltante le llega como alerta al dueño.",
        },
        {
            title: "Miles de artículos que cambian de precio",
            pain: "Con miles de artículos, actualizar precios uno por uno cada vez que llega la lista del proveedor es imposible.",
            solution: "Catálogo ilimitado y actualización masiva por categoría, con redondeo y vista previa antes de aplicar los cambios.",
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
    note: facturacionDisponible
        ? { text: "Facturación electrónica AFIP/ARCA: emitís Facturas A, B y C desde el mismo cobro del POS.", comingSoon: false }
        : {
              text: "Facturación electrónica AFIP/ARCA: está en desarrollo. Hoy Stocka emite Ticket X interno y seguís con tu facturador actual.",
              comingSoon: true,
          },
    cta: {
        heading: "Ordená tu ferretería esta semana",
        text: "14 días gratis con todas las funcionalidades y hasta 3 sucursales, sin cargar tarjeta.",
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
            a: "Los que necesites: productos, clientes, proveedores, cajas y ventas son ilimitados en todos los planes. Para cambiar precios de muchos artículos a la vez tenés actualización masiva por categoría.",
        },
        {
            q: "¿Cuánto cuesta para una ferretería?",
            a: `Se paga por cantidad de sucursales: ${starter.name} (${starter.branches.toLowerCase()}) US$ ${starter.monthly}/mes, ${pro.name} (${pro.branches.toLowerCase()}) US$ ${pro.monthly}/mes y ${ultra.name} (${ultra.branches.toLowerCase()}) US$ ${ultra.monthly}/mes, o menos pagando por año. Los límites de crédito en cuenta corriente vienen desde el plan Pro.`,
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
        "Software para distribuidoras con depósito y sucursales: listas de precios por cliente, cuenta corriente con límites, compras a proveedores y transferencias.",
    h1: "Sistema para distribuidoras con depósito, listas de precios y cuenta corriente",
    intro: "Una distribuidora vive entre el depósito, los clientes comerciales que compran todas las semanas y los proveedores que cambian costos sin aviso. Stocka junta las tres puntas en un solo sistema: stock por depósito y sucursal, precios por tipo de cliente y compras que actualizan el costo de reposición.",
    painsHeading: "Lo que se le complica a una distribuidora que crece",
    pains: [
        {
            title: "Un precio distinto para cada tipo de cliente",
            pain: "El almacén de barrio, el mayorista grande y el cliente de mostrador pagan distinto, y mantener esas tablas a mano termina en errores.",
            solution: "Agrupás a tus clientes en segmentos con su lista de precios automática (desde el plan Pro). Cada venta toma la lista del cliente sin que nadie la elija.",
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
        {
            title: "Cada puesto con sus permisos",
            pain: "El comprador, el encargado de depósito y el cajero no deberían poder hacer lo mismo en el sistema.",
            solution: "Tenés roles de Admin, Supervisor y Cajero en todos los planes, y desde Ultra creás roles a medida eligiendo exactamente qué puede hacer cada puesto.",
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
    note: facturacionDisponible
        ? { text: "Las ventas a tus clientes comerciales pueden salir con Factura A, B o C de AFIP/ARCA desde el mismo cobro.", comingSoon: false }
        : {
              text: "¿Necesitás facturar a tus clientes comerciales? La facturación electrónica AFIP/ARCA está en desarrollo; mientras tanto Stocka emite Ticket X interno y seguís con tu facturador.",
              comingSoon: true,
          },
    cta: {
        heading: "Poné en orden tu distribuidora",
        text: "Probá Stocka con depósito y hasta 3 sucursales durante 14 días, sin cargar tarjeta.",
    },
    faqs: [
        {
            q: "¿Puedo tener un depósito además de los locales?",
            a: "Sí. Cada depósito o local cuenta como sucursal, con su propio stock y sus propias cajas, y movés mercadería entre ellos con transferencias que se confirman en destino.",
        },
        {
            q: "¿Puedo asignarle una lista de precios a cada cliente?",
            a: "Sí. Desde el plan Pro agrupás clientes en segmentos con su lista de precios automática, y cada venta toma la lista que corresponde a ese cliente.",
        },
        {
            q: "¿Cómo registro las compras a proveedores?",
            a: "Con órdenes de compra y recepciones. Al recibir la mercadería se suma el stock y se actualiza el costo de reposición del producto.",
        },
        {
            q: "¿Qué plan me conviene si tengo depósito y dos locales?",
            a: `Contás tres sucursales, así que entra en ${pro.name}: US$ ${pro.monthly}/mes, o US$ ${pro.annual}/mes pagando por año. Incluye transferencias, órdenes de compra y límites de crédito.`,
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
    h1: "Sistema para corralón de materiales, del patio a la caja",
    intro: "En un corralón se vende por bolsa, por kilo y por metro, los precios del cemento y el hierro cambian seguido y buena parte de las ventas van a cuenta de constructores. Stocka ordena ese movimiento: stock exacto aunque vendas fracciones, precios que actualizás de a categorías y una caja que no deja diferencias sin explicar.",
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
            solution: "Cada retiro de caja exige un motivo, y desde el plan Pro los gastos operativos se registran y se descuentan de la caja o cuenta que los paga.",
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
    note: facturacionDisponible
        ? { text: "Las ventas del corralón pueden salir con Factura A, B o C de AFIP/ARCA desde el mismo cobro.", comingSoon: false }
        : {
              text: "La factura electrónica AFIP/ARCA para las obras está en camino. Hasta el lanzamiento, Stocka emite Ticket X interno y facturás como hoy.",
              comingSoon: true,
          },
    cta: {
        heading: "Ordená el patio y la caja de tu corralón",
        text: "14 días de prueba con todas las funcionalidades, sin cargar tarjeta.",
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
        "Control de stock multi-sucursal: catálogo único, stock separado por local, transferencias con confirmación y precios por sucursal. Desde 1 hasta +10 locales.",
    h1: "Control de stock multi-sucursal sin planillas ni llamadas",
    intro: "Cuando abrís el segundo local, el stock deja de ser un número y pasa a ser una pregunta: ¿cuánto hay acá, cuánto allá y cuánto está viajando? Stocka trata a tu empresa como una sola, con un catálogo único, pero separa el stock, las cajas y los precios de cada sucursal y depósito.",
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
        text: "La prueba gratis incluye hasta 3 sucursales durante 14 días, sin tarjeta.",
    },
    faqs: [
        {
            q: "¿Cómo se cobra si tengo varias sucursales?",
            a: `Por cantidad de sucursales y depósitos, no por usuarios ni ventas: ${starter.name} cubre ${starter.branches.toLowerCase()}, ${pro.name} ${pro.branches.toLowerCase()}, ${ultra.name} ${ultra.branches.toLowerCase()} y Enterprise más de 10, con precio a convenir.`,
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
    h1: "Control de caja con arqueo ciego y turnos que cierran sin diferencias ocultas",
    intro: "Las diferencias de caja casi nunca se explican solas. Stocka organiza el efectivo por turnos: cada cajero abre con lo que dejó el anterior, cada retiro tiene motivo y al cerrar declara lo que contó sin ver lo que el sistema esperaba.",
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
        {
            title: "Plata repartida en cajas, bancos y billeteras",
            pain: "Cobrás en efectivo, por transferencia y con billeteras virtuales, y al final del día no sabés dónde quedó cada peso.",
            solution: "Cada pago entra a una cuenta de fondos (caja física, banco o billetera) y ves en tiempo real cuánto hay en cada una.",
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
        text: "Probá los turnos con arqueo ciego durante 14 días, sin cargar tarjeta.",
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
            a: "Todas las que necesites: las cajas y los cajeros son ilimitados en todos los planes, sin licencias por usuario.",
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
        "Cuenta corriente de clientes integrada al punto de venta: saldos y pagos al día, límites de crédito por sucursal y listas de precios por segmento.",
    h1: "Cuenta corriente de clientes integrada a tu punto de venta",
    intro: "Vender a cuenta es parte del negocio, pero el cuaderno y la planilla no avisan cuándo un cliente se pasó ni cuánto te deben en total. En Stocka la cuenta corriente vive dentro del mismo sistema donde cobrás, así que cada venta a cuenta y cada pago impactan en el saldo en el momento.",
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
            solution: "Agrupás clientes en segmentos con una lista de precios automática (desde Pro): el precio sale solo al elegir el cliente.",
        },
    ],
    example: {
        heading: "Un cliente frecuente",
        text: "Un cliente del segmento Gremio compra a cuenta durante el mes y paga una parte por transferencia. Stocka le aplica su lista de precios, lleva su saldo frente al límite asignado y registra el pago en la cuenta bancaria donde entró.",
        sheetTitle: "Cuenta corriente · Cliente Gremio",
        rows: [
            { label: "Segmento", value: "Gremio" },
            { label: "Lista de precios", value: "Automática" },
            { label: "Pago recibido", value: "Transferencia → Banco", tone: "pos" },
            { label: "Saldo", value: "Dentro del límite", tone: "pos" },
        ],
    },
    cta: {
        heading: "Ordená tus cuentas corrientes",
        text: "Clientes ilimitados en todos los planes. Probalo 14 días gratis, sin tarjeta.",
    },
    faqs: [
        {
            q: "¿Qué incluye la cuenta corriente en cada plan?",
            a: `${starter.name} lleva saldos y pagos simples. Desde ${pro.name} sumás límites de crédito por sucursal y segmentos de clientes con listas de precios automáticas.`,
        },
        {
            q: "¿Hay un límite de clientes?",
            a: "No. Los clientes y proveedores son ilimitados en todos los planes.",
        },
        {
            q: "¿Puedo borrar una venta a cuenta cargada por error?",
            a: "No se borra: se anula con un contra-asiento que corrige el saldo y deja registrado quién la anuló, cuándo y por qué.",
        },
    ],
};

export const stockaPages: StockaPage[] = [
    facturacionDisponible ? facturacionDisponiblePage : facturacionProximamente,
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
