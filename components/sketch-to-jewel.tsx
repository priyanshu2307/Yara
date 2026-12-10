import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { AutoVideo } from "./auto-video";
import { Ornament } from "./ornament";

const steps = [
  { n: "01", title: "The sketch", body: "Each design is drawn first, with its stones, carat weights and gold mapped out." },
  { n: "02", title: "The stones", body: "Every stone is chosen by eye for color, life and brilliance." },
  { n: "03", title: "The jewel", body: "Set by hand in 18k gold, then certified and sent to you." },
];

/** "Behind the piece": the sketch-to-finished-jewel video with a short three-step story. */
type Media = {
  /** `wholeImage`: show the full photo at its own 3:4 shape instead of cropping it to the column height. */
  image: { src: string; alt: string; wholeImage?: boolean };
  video: { src: string; poster: string; label: string };
};

export function SketchToJewel({
  cta = { href: "/bespoke", label: "Start your own design" },
  media = { image: site.sketchImage, video: site.sketchVideo },
}: {
  cta?: { href: string; label: string };
  /** Photo on the left and video on the right (defaults to the sketch video, used on Bespoke). */
  media?: Media;
}) {
  const { image, video: v } = media;
  return (
    <section data-reveal className="mt-14 bg-surface sm:mt-28">
      <div className="mx-auto grid max-w-[1760px] items-center gap-12 px-4 py-10 sm:px-6 sm:py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto] lg:gap-16 lg:px-10 xl:gap-20">
        <div className={`relative hidden overflow-hidden lg:block ${image.wholeImage ? "aspect-[3/4]" : "h-full min-h-[560px]"}`}>
          <Image src={image.src} alt={image.alt} fill quality={90} sizes="30vw" className="object-cover" />
        </div>
        <div className="max-w-xl md:justify-self-center">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Behind the piece</p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            From sketch <em className="font-normal">to jewel</em>
          </h2>
          <Ornament className="mt-4 !justify-start" />
          <p className="mt-6 text-muted">
            Before a single stone is set, every Yara piece lives on paper. Here is what goes into
            making one, from the first drawing to the finished jewel.
          </p>
          <ol className="mt-10 space-y-7 border-l border-gold/50 pl-6">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="font-display text-lg text-gold">{s.n}</span>
                <h3 className="mt-1 font-display text-2xl">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
          <Link
            href={cta.href}
            className="mt-10 inline-block border border-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] transition hover:bg-foreground hover:text-background"
          >
            {cta.label}
          </Link>
        </div>
        <div className="relative mx-auto hidden aspect-[9/16] w-full overflow-hidden bg-background shadow-sm lg:block lg:w-[400px]">
          <AutoVideo src={v.src} poster={v.poster} label={v.label} className="absolute inset-0 h-full w-full object-cover" />
        </div>
        {/* Phones and tablets: the same photo and video, side by side as on the laptop. */}
        <div className="grid grid-cols-2 gap-3 md:col-span-2 lg:hidden">
          <div className="relative aspect-[3/4] overflow-hidden bg-background">
            <Image src={image.src} alt={image.alt} fill quality={90} sizes="50vw" className="object-cover" />
          </div>
          <div className="relative aspect-[3/4] overflow-hidden bg-background">
            <AutoVideo src={v.src} poster={v.poster} label={v.label} className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
