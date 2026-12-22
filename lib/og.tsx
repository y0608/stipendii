import { readFile } from "fs/promises";
import path from "path";
import { ImageResponse } from "next/og";

const DISPLAY = "Unbounded-latin, Unbounded-cyrillic";
const BODY = "Onest-latin, Onest-cyrillic";

export const OG_SIZE = { width: 1200, height: 630 };

const font = (pkg: string, file: string) =>
  readFile(path.join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file));

/** Share image: big title, optional highlighted amount and deadline, wordmark. */
export async function ogImage({ title, amount, deadline }: { title: string; amount?: string; deadline?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          padding: "64px 72px",
          fontFamily: BODY,
          color: "#1d2433",
          borderBottom: "16px solid #4b2bd6",
        }}
      >
        <div style={{ fontFamily: DISPLAY, fontSize: 30, fontWeight: 800, color: "#4b2bd6" }}>Стипендии</div>
        <div
          style={{
            fontFamily: DISPLAY,
            fontSize: title.length > 50 ? 52 : 64,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: -1,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", gap: 40, alignItems: "flex-end", fontSize: 34 }}>
          {amount && (
            <div
              style={{
                fontFamily: DISPLAY,
                fontWeight: 700,
                background: "#ffe45c",
                padding: "4px 14px",
              }}
            >
              {amount}
            </div>
          )}
          {deadline && <div style={{ color: "#5e6675" }}>{deadline}</div>}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      // Fontsource ships Cyrillic and Latin (digits, punctuation) as separate files, so each gets its own
      // family name and the styles list both.
      fonts: await Promise.all(
        (["cyrillic", "latin"] as const).flatMap((subset) => [
          font("unbounded", `unbounded-${subset}-800-normal.woff`).then((data) => ({ name: `Unbounded-${subset}`, data, weight: 800 as const })),
          font("unbounded", `unbounded-${subset}-700-normal.woff`).then((data) => ({ name: `Unbounded-${subset}`, data, weight: 700 as const })),
          font("onest", `onest-${subset}-400-normal.woff`).then((data) => ({ name: `Onest-${subset}`, data, weight: 400 as const })),
        ])
      ),
    }
  );
}
