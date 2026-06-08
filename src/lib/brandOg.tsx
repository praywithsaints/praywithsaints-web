import { ImageResponse } from "next/og";
import { SITE } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";
export const OG_ALT = `${SITE.name} — Catholic Prayers, Rosary & Devotions`;

// Candle-within-a-halo mark as a standalone SVG string (no text), embedded as
// an <img> data URI inside the OG image.
function markSvg(): string {
  const CX = 340;
  const CY = 160;
  let rays = "";
  for (let i = 0; i < 12; i++) {
    const a = ((i * 30 - 90) * Math.PI) / 180;
    const x1 = (CX + 86 * Math.cos(a)).toFixed(2);
    const y1 = (CY + 86 * Math.sin(a)).toFixed(2);
    const x2 = (CX + 94 * Math.cos(a)).toFixed(2);
    const y2 = (CY + 94 * Math.sin(a)).toFixed(2);
    rays += `<line x1='${x1}' y1='${y1}' x2='${x2}' y2='${y2}' stroke='#7F77DD' stroke-width='1.5' stroke-linecap='round'/>`;
  }
  return (
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='236 56 208 208'>` +
    `<circle cx='340' cy='160' r='96' fill='none' stroke='#7F77DD' stroke-width='1' stroke-dasharray='4 6' opacity='0.2'/>` +
    `<circle cx='340' cy='160' r='78' fill='none' stroke='#534AB7' stroke-width='1.5'/>` +
    rays +
    `<circle cx='340' cy='160' r='60' fill='#EEEDFE'/>` +
    `<rect x='328' y='168' width='24' height='36' rx='3' fill='#D3D1C7'/>` +
    `<rect x='344' y='168' width='8' height='36' rx='1' fill='#B4B2A9' opacity='0.5'/>` +
    `<ellipse cx='340' cy='168' rx='12' ry='3' fill='#D3D1C7'/>` +
    `<line x1='340' y1='168' x2='340' y2='157' stroke='#444441' stroke-width='1.5' stroke-linecap='round'/>` +
    `<path d='M340 108 C328 120 320 135 325 148 C328 156 335 160 340 158 C345 160 352 156 355 148 C360 135 352 120 340 108 Z' fill='#EF9F27'/>` +
    `<path d='M340 116 C333 126 329 138 333 147 C335 153 338 156 340 155 C342 156 345 153 347 147 C351 138 347 126 340 116 Z' fill='#FAC775'/>` +
    `<path d='M340 128 C337 134 336 141 337 146 C338 149 339 151 340 151 C341 151 342 149 343 146 C344 141 343 134 340 128 Z' fill='#FFF7ED'/>` +
    `<circle cx='340' cy='82' r='3' fill='#AFA9EC'/><circle cx='418' cy='160' r='3' fill='#AFA9EC'/>` +
    `<circle cx='340' cy='238' r='3' fill='#AFA9EC'/><circle cx='262' cy='160' r='3' fill='#AFA9EC'/>` +
    `</svg>`
  );
}

export function renderBrandOg() {
  const mark = `data:image/svg+xml;utf8,${encodeURIComponent(markSvg())}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#5b3a8c",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mark} width={250} height={250} alt="" />
        <div style={{ display: "flex", width: 540, height: 1, backgroundColor: "#AFA9EC", marginTop: 28, marginBottom: 22 }} />
        <div style={{ display: "flex", fontSize: 66, fontWeight: 700, color: "#EEEDFE" }}>Pray with Saints</div>
        <div style={{ display: "flex", fontSize: 30, color: "#CECBF6", marginTop: 16 }}>
          Lord, melt me like wax while You burn in me.
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#B4B2A9", letterSpacing: 3, marginTop: 20 }}>
          PRAYWITHSAINTS.COM
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
