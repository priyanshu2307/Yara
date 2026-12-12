import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { AutoVideo } from "./auto-video";
import { Ornament } from "./ornament";

const steps = [
  { n: "01", title: "The sketch", body: "Each design is drawn first, with its stones, carat weights and gold mapped out." },
  { n: "02", title: "The stones", body: "Chosen by eye in the markets of Mumbai and Jaipur for color, life and brilliance." },
  { n: "03", title: "The jewel", body: "Made in our own factory, set by hand in gold and given a high finish." },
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
      {/* Large screens: photo flush to the left edge, story in the middle, video on the right (Dec 2026 design). */}
      <div className="grid items-center gap-12 px-4 py-10 sm:px-6 sm:py-16 md:py-20 xl:min-h-[660px] xl:grid-cols-[500px_minmax(0,1fr)_372px] xl:items-stretch xl:gap-0 xl:p-0">
        <div className="relative hidden overflow-hidden xl:block">
          <Image src={image.src} alt={image.alt} fill quality={90} sizes="500px" className="object-cover" />
        </div>
        <div className="max-w-xl md:justify-self-center xl:self-center xl:px-12 xl:py-6">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Behind the piece</p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            From sketch <em className="font-normal">to jewel</em>
          </h2>
          <Ornament className="mt-4 !justify-start" />
          <p className="mt-6 text-muted">
            Every Yara piece starts as a drawing. Here is how a sketch becomes the finished jewel, in
            three steps.
          </p>
          <ol className="mt-10 space-y-7 border-l xl:mt-7 xl:space-y-5 border-gold/50 pl-6">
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
            className="mt-10 inline-block border border-foreground px-8 xl:mt-8 py-3.5 text-xs uppercase tracking-[0.2em] transition hover:bg-foreground hover:text-background"
          >
            {cta.label}
          </Link>
        </div>
        <div className="relative hidden overflow-hidden bg-background xl:block">
          <AutoVideo src={v.src} poster={v.poster} label={v.label} className="absolute inset-0 h-full w-full object-cover" />
        </div>
        {/* Phones and tablets: the same photo and video, side by side as on the laptop. */}
        <div className="mx-auto grid w-full max-w-3xl grid-cols-2 gap-3 xl:hidden">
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
