import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { stones } from "@/lib/stones";

export const metadata = { title: "Care for your Jewelry" };

export default function CarePage() {
  return (
    <InfoPage
      eyebrow="Customer care"
      title="Care for your Jewelry"
      intro="Fine jewelry is made to be worn. A little care keeps it bright for a lifetime."
    >
      <h2>Everyday care</h2>
      <ul>
        <li>Put your jewelry on last, after perfume, lotion and hairspray, and take it off first.</li>
        <li>Remove pieces before swimming, the gym, gardening or cleaning.</li>
        <li>Store each piece separately in its Yara box or a soft pouch so harder stones don&apos;t scratch softer ones.</li>
        <li>Check prongs and clasps now and then; if a stone feels loose, stop wearing it and contact us.</li>
      </ul>

      <h2>Cleaning at home</h2>
      <p>
        Soak in lukewarm water with a drop of mild dish soap, brush gently with a soft toothbrush
        (especially behind the stones), rinse and pat dry with a lint-free cloth.
      </p>

      <h2>Stone by stone</h2>
      {stones.map((s) => (
        <div key={s.id}>
          <h3>{s.name}</h3>
          <p>{s.care}</p>
        </div>
      ))}

      <h2>Professional care</h2>
      <p>
        We&apos;re happy to inspect, clean and check the settings of any Yara piece.{" "}
        <Link href="/contact">Contact us</Link> or <Link href="/appointments">book an appointment</Link>.
      </p>
    </InfoPage>
  );
}
