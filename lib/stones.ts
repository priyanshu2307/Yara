// The Stone Guide: shown on /stones, the homepage "Stone Edit" row and stone collection pages.
// Facts are standard gemology; edit freely.

export type Stone = {
  id: string;
  name: string;
  /** Collection to shop this stone. */
  collection: string;
  image: string;
  tagline: string;
  intro: string;
  facts: { label: string; value: string }[];
  lookFor: string;
  care: string;
};

export const stones: Stone[] = [
  {
    id: "emerald",
    name: "Emerald",
    collection: "/collections/emeralds",
    image: "/images/yara-site/ring-trinity-emerald.webp",
    tagline: "The green of spring",
    intro:
      "The green variety of beryl, prized for thousands of years. Almost every emerald carries tiny natural inclusions, known in the trade as its jardin, or garden. They are the stone's fingerprint, not a flaw.",
    facts: [
      { label: "Color", value: "Bluish green to pure, vivid green" },
      { label: "Origins", value: "Colombia, Zambia, Brazil" },
      { label: "Hardness", value: "7.5 to 8 on the Mohs scale" },
      { label: "Birthstone", value: "May" },
    ],
    lookFor:
      "Color comes first: a rich, even green with medium to medium-dark tone. Transparency and liveliness matter more than perfect clarity.",
    care:
      "Most emeralds are traditionally oiled. Clean with lukewarm soapy water and a soft brush; avoid ultrasonic cleaners, steam and harsh chemicals.",
  },
  {
    id: "ruby",
    name: "Ruby",
    collection: "/collections/rubies",
    image: "/images/yara-site/ring-ruby-cabochon.webp",
    tagline: "The king of gems",
    intro:
      "Red corundum, second only to diamond in hardness. The finest rubies show a vivid, slightly purplish red, often called pigeon's blood, and glow under daylight thanks to natural fluorescence.",
    facts: [
      { label: "Color", value: "Pinkish red to deep, vivid red" },
      { label: "Origins", value: "Myanmar, Mozambique, Thailand, Sri Lanka" },
      { label: "Hardness", value: "9 on the Mohs scale" },
      { label: "Birthstone", value: "July" },
    ],
    lookFor:
      "Strong, saturated red that stays bright in different light. Size matters too: fine rubies over a carat are genuinely rare.",
    care:
      "Very durable for everyday wear. Clean with warm soapy water. Ask us before ultrasonic cleaning, as some treatments are sensitive to it.",
  },
  {
    id: "sapphire",
    name: "Sapphire",
    collection: "/collections/aquamarine-and-sapphire",
    image: "/images/yara-site/ring-rainbow-sapphire.webp",
    tagline: "Deep blue, worn every day",
    intro:
      "Ruby's sister stone: the same corundum, in every color except red. Blue is the classic, but sapphires also come in pink, yellow, violet and the rare peach-pink padparadscha.",
    facts: [
      { label: "Color", value: "Royal and cornflower blue, plus fancy colors" },
      { label: "Origins", value: "Sri Lanka (Ceylon), Madagascar, Myanmar, Kashmir" },
      { label: "Hardness", value: "9 on the Mohs scale" },
      { label: "Birthstone", value: "September" },
    ],
    lookFor:
      "A velvety, saturated blue that is neither too dark nor too pale, with even color across the stone and no strong zoning.",
    care:
      "One of the toughest gems, ideal for rings worn daily. Warm soapy water and a soft brush keep it bright.",
  },
  {
    id: "aquamarine",
    name: "Aquamarine",
    collection: "/collections/aquamarine-and-sapphire",
    image: "/images/yara-site/stone-aquamarine-and-sapphire.webp",
    tagline: "The color of the sea",
    intro:
      "Emerald's calm cousin, also a beryl. Aquamarine is usually remarkably clean, which lets larger cuts show off clear, glassy brilliance.",
    facts: [
      { label: "Color", value: "Pale sky blue to deep sea blue" },
      { label: "Origins", value: "Brazil, Madagascar, Nigeria, Mozambique" },
      { label: "Hardness", value: "7.5 to 8 on the Mohs scale" },
      { label: "Birthstone", value: "March" },
    ],
    lookFor:
      "The deeper and more saturated the blue, the more valuable the stone. Look for eye-clean clarity and a crisp, lively cut.",
    care:
      "Clean with warm soapy water. Durable, but store it apart from harder stones like diamonds and sapphires to avoid scratches.",
  },
  {
    id: "diamond",
    name: "Diamond",
    collection: "/collections/diamonds",
    image: "/images/yara-site/stone-diamonds-bangle.webp",
    tagline: "Forever pieces",
    intro:
      "Pure carbon and the hardest natural material on earth. We buy our diamonds in the Mumbai market, India's diamond capital, through our own sourcing office, choosing them for fire and brilliance as much as for grade.",
    facts: [
      { label: "Grading", value: "Cut, color, clarity, carat: the 4Cs" },
      { label: "We buy in", value: "Mumbai, India" },
      { label: "Hardness", value: "10 on the Mohs scale" },
      { label: "Birthstone", value: "April" },
    ],
    lookFor:
      "Cut matters most: it decides how much a diamond sparkles. Then balance color, clarity and carat to suit the design and your budget.",
    care:
      "Diamonds attract oils, which dull their sparkle. Soak in warm soapy water and brush gently behind the stone.",
  },
];

/** Which stones each collection page should explain. */
export const stonesForCollection: Record<string, string[]> = {
  emeralds: ["emerald"],
  rubies: ["ruby"],
  "aquamarine-and-sapphire": ["aquamarine", "sapphire"],
  diamonds: ["diamond"],
  "toi-et-moi": ["emerald", "diamond"],
};

/** "May birthstone", "March & September birthstones", or "" for collections that aren't one stone family. */
export function birthstoneLabel(handle: string): string {
  if (handle === "toi-et-moi") return "";
  const months = (stonesForCollection[handle] ?? [])
    .map((id) => stones.find((st) => st.id === id)?.facts.find((f) => f.label === "Birthstone")?.value)
    .filter(Boolean) as string[];
  if (months.length === 0) return "";
  return months.length === 1 ? `${months[0]} birthstone` : `${months.join(" & ")} birthstones`;
}
