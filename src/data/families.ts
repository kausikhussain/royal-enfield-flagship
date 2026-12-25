import type { EditorialFamilyId } from "./bikes";

export interface FamilyDefinition {
  id: EditorialFamilyId;
  title: string;
  subtitle: string;
  editorialNote: string;
  classificationDisclosure: string;
  representativeSlug: string;
  memberSlugs: string[];
  heroImage: string;
  accentTone: string;
}

export const EDITORIAL_FAMILIES: FamilyDefinition[] = [
  {
    id: "heritage",
    title: "Heritage",
    subtitle: "Since 1901 · Madras Pinstripes & Casquette Steel",
    editorialNote:
      "From the 1932 Bullet lineage to the 349 cc Classic and twin-cylinder Classic 650 and Bullet 650 — hand-pinstriped tanks, cast-metal casquettes, and timeless riding geometry.",
    classificationDisclosure: "Editorial grouping spanning J-Series 350 cc and 650 Twin platforms.",
    representativeSlug: "classic-350",
    memberSlugs: ["classic-350", "bullet-350", "goan-classic-350", "classic-650", "bullet-650"],
    heroImage: "/media/bikes/classic-350/gallery-1.jpg",
    accentTone: "#b82927",
  },
  {
    id: "adventure",
    title: "Adventure",
    subtitle: "High Altitude · Long-Travel Chassis",
    editorialNote:
      "Engineered above 5,000 metres in the Indian Himalayas — spanning the air-cooled Himalayan 440, liquid-cooled Sherpa 452 Himalayan 450, and twin-cylinder Himalayan 750.",
    classificationDisclosure: "Editorial grouping covering 443 cc, 452 cc, and 743 cc adventure platforms.",
    representativeSlug: "himalayan-450",
    memberSlugs: ["himalayan-450", "himalayan-750", "himalayan-440"],
    heroImage: "/media/bikes/himalayan-450/gallery-1.jpeg",
    accentTone: "#c59b43",
  },
  {
    id: "twins",
    title: "650 Twins",
    subtitle: "270° Crank · Harris Double Cradle",
    editorialNote:
      "Air-oil cooled 648 cc parallel twins built in collaboration with Harris Performance — pairing effortless highway torque with British roadster and café racer poise.",
    classificationDisclosure: "Editorial grouping featuring parallel-twin roadster & café racer models.",
    representativeSlug: "interceptor-650",
    memberSlugs: ["interceptor-650", "continental-gt-650"],
    heroImage: "/media/bikes/continental-gt-650/gallery-1.jpg",
    accentTone: "#a79172",
  },
  {
    id: "cruiser",
    title: "Cruisers",
    subtitle: "Low-Slung Highway Poise",
    editorialNote:
      "Forward-set ergonomics, sculpted teardrop tanks, and deep highway stability across the Meteor 350, modular Shotgun 650 custom, and flagship Super Meteor 650.",
    classificationDisclosure: "Editorial grouping uniting single- and twin-cylinder cruisers.",
    representativeSlug: "super-meteor-650",
    memberSlugs: ["super-meteor-650", "shotgun-650", "meteor-350"],
    heroImage: "/media/bikes/super-meteor-650/gallery-1.png",
    accentTone: "#775744",
  },
  {
    id: "roadster",
    title: "Roadsters",
    subtitle: "Agile 17-Inch Street Geometry",
    editorialNote:
      "Tight wheelbases, brisk steering geometry, and 17-inch alloys engineered for urban filtration and Sunday mountain switchbacks.",
    classificationDisclosure: "Editorial grouping combining the 349 cc Hunter and 452 cc Guerrilla.",
    representativeSlug: "guerrilla-450",
    memberSlugs: ["guerrilla-450", "hunter-350"],
    heroImage: "/media/bikes/guerrilla-450/gallery-1.jpeg",
    accentTone: "#285f8c",
  },
  {
    id: "scrambler",
    title: "Scramblers",
    subtitle: "Dual-Surface Grit & Switchable ABS",
    editorialNote:
      "High exhaust routing, dual-purpose tread, and switchable rear ABS uniting the 2-into-1 Bear 650 and 6-speed Scram 440.",
    classificationDisclosure: "Editorial grouping covering 443 cc single and 648 cc twin scramblers.",
    representativeSlug: "bear-650",
    memberSlugs: ["bear-650", "scram-440"],
    heroImage: "/media/bikes/bear-650/gallery-1.jpg",
    accentTone: "#d48324",
  },
];
