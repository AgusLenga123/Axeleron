/** Contenedor de Google Tag Manager del sitio. NEXT_PUBLIC_GTM_ID permite reemplazarlo al compilar. */
const DEFAULT_GTM_ID = "GTM-WDQ87XM7";

const gtmId = (process.env.NEXT_PUBLIC_GTM_ID || "").trim() || DEFAULT_GTM_ID;
// Solo IDs con formato válido (GTM-XXXXXXX): evita inyectar cualquier otra cosa en el script.
const validId = /^GTM-[A-Z0-9]+$/i.test(gtmId) ? gtmId.toUpperCase() : "";

const gtmSnippet = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${validId}');`;

/**
 * Snippet principal de GTM. Va dentro de <head> del layout raíz (lo más arriba posible).
 * Es HTML del servidor: el sitio es estático, así que queda una sola vez en cada página
 * y no se vuelve a ejecutar al navegar entre páginas del lado del cliente.
 */
export function GoogleTagManagerHead() {
    if (!validId) return null;
    return <script id="gtm" dangerouslySetInnerHTML={{ __html: gtmSnippet }} />;
}

/** Respaldo sin JavaScript. Va justo después de abrir <body>. */
export function GoogleTagManagerNoScript() {
    if (!validId) return null;
    return (
        <noscript>
            <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${validId}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
                title="Google Tag Manager"
            />
        </noscript>
    );
}
