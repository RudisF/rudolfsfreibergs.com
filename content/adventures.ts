export interface AdventurePhoto {
  src: string;
  alt: string;
  /** CSS object-position, e.g. "50% 40%" */
  position?: string;
}

export interface Adventure {
  year: number;
  slug: string;
  /** Heading, split so the second part can be set in gold. */
  title: [string, string];
  paragraphs: string[];
  /** "wide-top": one wide image over three. "tall-left": one tall image beside three. */
  mosaic: "wide-top" | "tall-left";
  photos: AdventurePhoto[];
  /** Text panel on the left or the right of the mosaic. */
  textSide: "left" | "right";
  tone: "sand" | "navy";
  /** Optional link to the story, shown under the text. */
  cta?: { label: string; href: string };
}

export const adventures: Adventure[] = [
  {
    year: 2026,
    slug: "nepal",
    title: ["Two months in", "Nepal"],
    paragraphs: [
      "Friendship, what Buddhism teaches us, and deeper knowledge of meditation and sound therapy.",
      "I spent two months in Nepal studying sound vibrations and meditation. The rest of the trip was for friendship: a close friend from Sacramento and I headed into the Himalayas for the hardest trek of our lives. The Three Passes loop: Kongma La, Cho La, Renjo La. 160 km.",
    ],
    mosaic: "wide-top",
    photos: [
      {
        src: "/images/adventures/Nepal_Three_Passes_Loop.jpg",
        alt: "Meditating on the Three Passes loop, Nepal",
        position: "50% 45%",
      },
      { src: "/images/adventures/Nepal_6.JPG", alt: "Stupa and prayer flags in the Khumbu valley" },
      { src: "/images/adventures/Nepal_4.JPG", alt: "Stupa at night, Nepal" },
      { src: "/images/adventures/Nepal_5.jpg", alt: "Himalayan valley in black and white" },
    ],
    textSide: "right",
    tone: "sand",
  },
  {
    year: 2025,
    slug: "mauritania",
    title: ["Solo across", "the western Sahara"],
    paragraphs: [
      "My first real burnout. I went alone to trust my own decisions again and fix the direction of my life.",
      "Burning with fever, I lit a cigar on top of an iron ore train and watched hundreds of kilometres of nothing go by.",
    ],
    mosaic: "tall-left",
    photos: [
      { src: "/images/adventures/Mauritania_Main.JPG", alt: "On the iron ore train at sunset" },
      {
        src: "/images/adventures/Mauritania_5.JPG",
        alt: "With camel traders at the Nouakchott camel market, Mauritania",
        position: "50% 45%",
      },
      {
        src: "/images/adventures/Mauritania_4.jpg",
        alt: "Tea being poured, Mauritania",
        position: "50% 45%",
      },
      {
        src: "/images/adventures/Mauritania_3.jpg",
        alt: "Street vendor with a bread cart, Mauritania",
        position: "50% 40%",
      },
    ],
    textSide: "left",
    tone: "navy",
    cta: { label: "Read the story", href: "/blog/why-burnout-sent-me-to-the-sahara-alone" },
  },
  {
    year: 2017,
    slug: "peru",
    title: ["Half a year in", "Peru"],
    paragraphs: [
      "My initiation into manhood, and overcoming a great loss.",
      "Six months in Peru. Three trips deep into the Amazon: trekking under canopy that swallows the light, sleeping in outposts, fishing for piranhas off the side of a boat.",
      "This trip is what led me to study with the Foundation for Shamanic Studies.",
    ],
    mosaic: "wide-top",
    photos: [
      {
        src: "/images/adventures/Peru_Amazon_Jungle_Iquitos.jpg",
        alt: "With a local tribe in the Amazon near Iquitos",
      },
      { src: "/images/adventures/Peru_4.jpg", alt: "Above Machu Picchu", position: "50% 40%" },
      {
        src: "/images/adventures/Peru_2.jpg",
        alt: "Holding a sloth in the Amazon",
        position: "50% 40%",
      },
    ],
    textSide: "right",
    tone: "sand",
  },
];
