/**
 * Portfolio content: the original Aerolens clips and Instagram reels.
 */

export type Category = "brand" | "real-estate" | "aerial";

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "brand", label: "Brand Films" },
  { id: "real-estate", label: "Real Estate" },
  { id: "aerial", label: "Aerial" },
];

export const categoryLabel: Record<Category, string> = {
  brand: "Brand Film",
  "real-estate": "Real Estate",
  aerial: "Aerial",
};

export type Film = {
  kind: "film";
  slug: string;
  title: string;
  client: string;
  category: Category;
  summary: string;
  /** Muted loops for previews */
  loop: string;
  loopMobile: string;
  /** Original clip with audio for the lightbox */
  full: string;
  poster: string;
  /** Google Drive id of the full-length film, when published */
  driveId?: string;
  /** Original Instagram post, for reels */
  instagram?: string;
  /**
   * Layout hint for the asymmetric grid.
   * "feature" is a wider landscape card; "reel" is a vertical 9:16 card.
   */
  layout: "wide" | "narrow" | "cinema" | "feature" | "reel";
};

const v = (slug: string) => ({
  loop: `/media/video/${slug}.mp4`,
  loopMobile: `/media/video/${slug}-m.mp4`,
  full: `/media/video/${slug}-hd.mp4`,
  poster: `/media/posters/${slug}.webp`,
});

export const films: Film[] = [
  {
    kind: "film",
    slug: "tanishq",
    title: "Shine Your Light",
    client: "Tanishq",
    category: "brand",
    summary:
      "A gliding interior walkthrough of a Tanishq showroom, moving display to display in one continuous, unbroken flight.",
    ...v("tanishq"),
    driveId: "1-AtPpB3OBlBE9yte7pMLq414j2mUkVcn",
    layout: "wide",
  },
  {
    kind: "film",
    slug: "titan",
    title: "Titan World",
    client: "Titan",
    category: "brand",
    summary:
      "An indoor fly-through of a Titan World store, threading between watch walls, storefront signage and brand displays.",
    ...v("titan"),
    driveId: "1p5pe4QKWYQqrJMIM2shpIGTiDp0nG5q3",
    layout: "narrow",
  },
  {
    kind: "film",
    slug: "golden",
    title: "Golden Fortune",
    client: "Prakruti",
    category: "real-estate",
    summary:
      "From the entrance gateway down the main avenue to a high reveal of the plotted layout, showing the whole development in a single move.",
    ...v("golden"),
    driveId: "1O1InVngM50Pv8PQy_cPGbmWkaeyYJWda",
    layout: "narrow",
  },
  {
    kind: "film",
    slug: "whitefield",
    title: "White Field Annex",
    client: "Prakruti · Shadnagar",
    category: "real-estate",
    summary:
      "Highway-frontage aerials of the White Field Annex layout, framing access, surroundings and scale for buyers.",
    ...v("whitefield"),
    driveId: "11SJjymShwYjWJWkAQ0QxlTP4r8P1i_Yg",
    layout: "wide",
  },
  {
    kind: "film",
    slug: "hyderabad",
    title: "Hyderabad",
    client: "Aerolens · Reel",
    category: "aerial",
    summary:
      "A slow, high orbit over the city: the metro line sweeping past a domed landmark, with the skyline stacked out to the horizon.",
    ...v("hyderabad"),
    instagram: "https://www.instagram.com/p/DVbTLamEh9A/",
    layout: "cinema",
  },
  {
    kind: "film",
    slug: "telangana",
    title: "Telangana",
    client: "Aerolens · Reel",
    category: "aerial",
    summary:
      "A Formation Day montage across the state: temples and the Charminar, hilltop forts, a river crossing, cathedral spires, flyovers and the city after dark.",
    ...v("telangana"),
    instagram: "https://www.instagram.com/reel/DZAZqouhwDn/",
    layout: "feature",
  },
  {
    kind: "film",
    slug: "narsapur",
    title: "Narsapur Forest",
    client: "Aerolens · Reel",
    category: "aerial",
    summary:
      "Forty minutes from Hyderabad: unbroken forest canopy, a winding road, birds over the lake and a red watchtower rising above the trees.",
    ...v("narsapur"),
    instagram: "https://www.instagram.com/reel/DbLmYLitZP6/",
    layout: "wide",
  },
  {
    kind: "film",
    slug: "reception",
    title: "Soft Florals",
    client: "Shootera × Aerolens",
    category: "brand",
    summary:
      "A reception designed to leave a lasting impression. Floral arches, copper frames and every detail brought to life in one gliding flight.",
    ...v("reception"),
    instagram: "https://www.instagram.com/reel/DaLOJAdOL3S/",
    layout: "wide",
  },
  {
    kind: "film",
    slug: "tankbund",
    title: "Tank Bund",
    client: "Aerolens · Reel",
    category: "aerial",
    summary:
      "Hyderabad after dark: the lit domes of the Secretariat, the Buddha on Hussain Sagar and the glowing loop of Tank Bund.",
    ...v("tankbund"),
    instagram: "https://www.instagram.com/reel/DOnxCW5kcI1/",
    layout: "wide",
  },
];
