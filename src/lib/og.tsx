import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Imagen Open Graph de Stocka (1200x630), compartida por la home y las páginas /stocka/*.
export const ogSize = { width: 1200, height: 630 };

export async function stockaOgImage({ title, subtitle }: { title: string; subtitle: string }) {
    const logo = await readFile(join(process.cwd(), "public/brand/logo-rocket.png"));
    const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "72px 80px",
                    backgroundColor: "#07070a",
                    backgroundImage:
                        "radial-gradient(circle at 85% 0%, rgba(139,92,246,0.45), transparent 55%), radial-gradient(circle at 0% 100%, rgba(34,211,238,0.22), transparent 50%)",
                    color: "#f5f5f7",
                    fontFamily: "sans-serif",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "8px 18px",
                            borderRadius: 999,
                            backgroundColor: "rgba(163,230,53,0.15)",
                            color: "#a3e635",
                            fontSize: 22,
                            letterSpacing: 3,
                            textTransform: "uppercase",
                        }}
                    >
                        <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "#a3e635" }} />
                        Stocka
                    </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                    <div style={{ display: "flex", fontSize: 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2.5, maxWidth: 1000 }}>
                        {title}
                    </div>
                    <div style={{ display: "flex", fontSize: 36, color: "#a1a1aa" }}>
                        {subtitle}
                    </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#d4d4d8" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo admite <img> */}
                    <img src={logoSrc} width={62} height={36} alt="" />
                    axeliron.com
                </div>
            </div>
        ),
        ogSize
    );
}
