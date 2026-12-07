import Link from "next/link";
import { InfoPage } from "@/components/info-page";

export const metadata = { title: "Size Guide" };

// US ring sizes with inner diameter / circumference (mm).
const rings = [
  ["4", "14.9", "46.8"], ["4.5", "15.3", "48.0"], ["5", "15.7", "49.3"], ["5.5", "16.1", "50.6"],
  ["6", "16.5", "51.9"], ["6.5", "16.9", "53.1"], ["7", "17.3", "54.4"], ["7.5", "17.7", "55.7"],
  ["8", "18.1", "57.0"], ["8.5", "18.5", "58.3"], ["9", "19.0", "59.5"], ["9.5", "19.4", "60.8"], ["10", "19.8", "62.1"],
];

const necklaces = [
  ["14 in / 35 cm", "Choker: sits high on the neck"],
  ["16 in / 40 cm", "Collar: rests at the base of the neck"],
  ["18 in / 45 cm", "Princess: falls just below the collarbone"],
  ["20 in / 50 cm", "Matinee: a few inches below the collarbone"],
  ["24 in / 60 cm", "Long: sits at or below the neckline"],
];

const bracelets = [
  ["6 in / 15.2 cm", "Petite wrist"],
  ["6.5 in / 16.5 cm", "Small to medium"],
  ["7 in / 17.8 cm", "Medium (most common)"],
  ["7.5 in / 19 cm", "Large"],
];

const table = "w-full border-collapse text-left text-sm [&_td]:border-b [&_td]:border-line [&_td]:py-2.5 [&_td]:pr-4 [&_th]:border-b [&_th]:border-line [&_th]:py-3 [&_th]:pr-4 [&_th]:text-xs [&_th]:font-normal [&_th]:uppercase [&_th]:tracking-[0.12em] [&_th]:text-muted";

export default function SizeGuidePage() {
  return (
    <InfoPage
      eyebrow="Customer care"
      title="Size Guide"
      intro="Rings, bracelets and necklaces can be sized to fit you. Not sure? Contact us and we'll help you find your size."
    >
      <h2>Rings</h2>
      <p>
        Measure the inside diameter of a ring that fits the finger you&apos;ll wear it on, or wrap a strip
        of paper around the base of your finger, mark where it overlaps and measure the length
        (circumference). Fingers are slightly larger at the end of the day and in warm weather.
      </p>
      <div className="overflow-x-auto">
        <table className={table}>
          <thead>
            <tr><th>US size</th><th>Diameter (mm)</th><th>Circumference (mm)</th></tr>
          </thead>
          <tbody>
            {rings.map(([s, d, c]) => (
              <tr key={s}><td className="font-semibold">{s}</td><td>{d}</td><td>{c}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Bracelets</h2>
      <p>
        Measure your wrist just below the wrist bone with a soft tape, then add about 1/2 to 3/4 inch
        (1.5 to 2 cm) for a comfortable fit. Tennis bracelets look best with a little movement.
      </p>
      <div className="overflow-x-auto">
        <table className={table}>
          <thead><tr><th>Length</th><th>Fits</th></tr></thead>
          <tbody>
            {bracelets.map(([l, f]) => (<tr key={l}><td className="font-semibold">{l}</td><td>{f}</td></tr>))}
          </tbody>
        </table>
      </div>

      <h2>Necklaces</h2>
      <p>Lay a chain you love flat and measure it end to end, clasp included.</p>
      <div className="overflow-x-auto">
        <table className={table}>
          <thead><tr><th>Length</th><th>Where it sits</th></tr></thead>
          <tbody>
            {necklaces.map(([l, f]) => (<tr key={l}><td className="font-semibold">{l}</td><td>{f}</td></tr>))}
          </tbody>
        </table>
      </div>

      <h2>About customization</h2>
      <p>
        Ready-to-ship pieces can be <strong>sized only</strong>: ring size, bracelet length and necklace
        length. The metal, gold purity, weight and stones are as described on each product page. For a
        piece designed entirely around you, explore <Link href="/bespoke">Bespoke</Link>.
      </p>
    </InfoPage>
  );
}
