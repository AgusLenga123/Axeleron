/** <script type="application/ld+json"> renderizado en el servidor. */
export function JsonLd({ data }: { data: object }) {
    // Escapa "<" para que ningún texto pueda cerrar el <script>.
    const json = JSON.stringify(data).replace(/</g, "\\u003c");
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
