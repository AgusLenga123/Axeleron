import Link from "next/link";
import { Mail } from "lucide-react";
import { site } from "@/lib/site";
import { stockaPagePath, stockaPages } from "@/content/stocka-pages";
import { Logo } from "./Navbar";

export function Footer() {
    return (
        <footer className="border-t border-white/[0.06] pb-24 pt-14 md:pb-10">
            <div className="mx-auto max-w-6xl flex flex-col gap-10 px-4 md:flex-row md:items-start md:justify-between">
                <div className="max-w-xs space-y-3">
                    <Logo />
                    <p className="text-sm leading-relaxed text-muted-foreground">
                        Stocka, el ERP y punto de venta para comercios multi-sucursal. Más callbots y chatbots con IA que atienden 24/7, software a medida y landings que venden: toda la tecnología de tu empresa, en un solo equipo.
                    </p>
                </div>

                <nav className="flex flex-wrap gap-x-12 gap-y-8 text-sm" aria-label="Pie de página">
                    <ul className="space-y-2.5 text-muted-foreground">
                        <li className="pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground">Stocka ERP</li>
                        <li><Link href="/#demo" className="hover:text-foreground">Demo</Link></li>
                        <li><Link href="/#funciones" className="hover:text-foreground">Funciones</Link></li>
                        <li><Link href="/#planes" className="hover:text-foreground">Planes</Link></li>
                        <li><Link href="/#faq" className="hover:text-foreground">FAQ</Link></li>
                        <li><a href={site.stocka.erpUrl} data-ubicacion="footer_ingresar" data-erp-login className="hover:text-foreground">Ingresar al ERP</a></li>
                        <li><a href={site.stocka.posUrl} data-ubicacion="footer_ingresar" data-erp-login className="hover:text-foreground">Ingresar al POS</a></li>
                        {stockaPages.map((p) => (
                            <li key={p.slug}>
                                <Link href={stockaPagePath(p.slug)} className="hover:text-foreground">
                                    {p.navLabel}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <ul className="space-y-2.5 text-muted-foreground">
                        <li className="pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground">Landings</li>
                        <li><Link href="/landings/#disenos" className="hover:text-foreground">Diseños</Link></li>
                        <li><Link href="/landings/#proceso" className="hover:text-foreground">Proceso</Link></li>
                        <li><Link href="/landings/#precio" className="hover:text-foreground">Precio</Link></li>
                        <li><Link href="/landings/#faq" className="hover:text-foreground">FAQ</Link></li>
                    </ul>
                    <ul className="space-y-2.5 text-muted-foreground">
                        <li className="pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground">Chatbots</li>
                        <li><Link href="/chatbots/#demo" className="hover:text-foreground">Demo</Link></li>
                        <li><Link href="/chatbots/#casos" className="hover:text-foreground">Casos de uso</Link></li>
                        <li><Link href="/chatbots/#precio" className="hover:text-foreground">Cómo cobramos</Link></li>
                        <li><Link href="/chatbots/#faq" className="hover:text-foreground">FAQ</Link></li>
                    </ul>
                    <ul className="space-y-2.5 text-muted-foreground">
                        <li className="pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground">Callbots</li>
                        <li><Link href="/callbots/#demo" className="hover:text-foreground">Demo</Link></li>
                        <li><Link href="/callbots/#casos" className="hover:text-foreground">Casos de uso</Link></li>
                        <li><Link href="/callbots/#precio" className="hover:text-foreground">Cómo cobramos</Link></li>
                        <li><Link href="/callbots/#faq" className="hover:text-foreground">FAQ</Link></li>
                    </ul>
                    <ul className="space-y-2.5 text-muted-foreground">
                        <li className="pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground">Contacto</li>
                        <li>
                            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-foreground">
                                <Mail className="h-4 w-4" /> {site.email}
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>

            <div className="mx-auto max-w-6xl mt-12 px-4">
                <p className="select-none bg-gradient-to-b from-white/[0.07] to-transparent bg-clip-text text-center text-[22vw] font-semibold leading-none tracking-[-0.06em] text-transparent md:text-[min(16vw,230px)]">
                    Axeliron
                </p>
                <p className="mt-6 text-center text-xs text-muted-foreground">
                    © {new Date().getFullYear()} Axeliron. Todos los derechos reservados.
                </p>
            </div>
        </footer>
    );
}
