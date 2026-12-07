import { ogSize, stockaOgImage } from "@/lib/og";

// Imagen para compartir la home (Stocka). Vive en el grupo (stocka) para que no la hereden
// /landings/, /chatbots/ ni /callbots/.
export const dynamic = "force-static";
export const alt = "Stocka — ERP y punto de venta para comercios. Cajas a prueba de fraude · Stock por sucursal";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
    return stockaOgImage({
        title: "Stocka — ERP y punto de venta para comercios",
        subtitle: "Cajas a prueba de fraude · Stock por sucursal",
    });
}
