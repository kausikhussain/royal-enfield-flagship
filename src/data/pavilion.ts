export interface PavilionChapter {
  id: string;
  chapterNumber: string;
  eraLabel: string;
  title: string;
  subtitle: string;
  locationLabel: string;
  placardText: string;
  verifiedDates: string[];
  featuredBikeSlug: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
  license: string;
}

export const PAVILION_CHAPTERS: PavilionChapter[] = [
  {
    id: "redditch-to-madras",
    chapterNumber: "ROOM 01",
    eraLabel: "1901 — 1955 — 2013",
    title: "Redditch to Madras",
    subtitle: "From English Ordnance Precision to Tamil Nadu Manufacturing",
    locationLabel: "Redditch, Worcestershire → Tiruvottiyur, Oragadam & Vallam Vadagal",
    placardText:
      "The Enfield Cycle Company produced its first motorcycle in Redditch in 1901 under the creed 'Made Like a Gun'. In 1955, Enfield of India partnered with Madras Motors to begin local Bullet assembly in Tiruvottiyur, Chennai—evolving into modern global manufacturing plants at Oragadam (2013) and Vallam Vadagal (2017).",
    verifiedDates: [
      "1901 · First Royal Enfield motorcycle built in Redditch, England",
      "1932 · Bullet nameplate introduced",
      "1955 · Enfield India founded with Madras Motors in Chennai",
      "2013 / 2017 · Oragadam & Vallam Vadagal facilities commissioned",
    ],
    featuredBikeSlug: "bullet-350",
    image: "/media/heritage/redditch-single-museum.jpg",
    imageAlt: "Historic Royal Enfield 500 cc single-cylinder motorcycle preserved on display",
    imageCredit: "Ronald Saunders (Wikimedia Commons)",
    license: "CC BY-SA 2.0",
  },
  {
    id: "spirit-of-exploration",
    chapterNumber: "ROOM 02",
    eraLabel: "HIGH-ALTITUDE EXPEDITIONS",
    title: "The Spirit of Exploration",
    subtitle: "Tested Across Ladakh, Khardung La, and Umling La",
    locationLabel: "Leh · Pangong Tso · Hanle · Umling La",
    placardText:
      "Long before purpose-built adventure machines joined the line, Indian riders rode Cast-Iron Bullets over high Himalayan gravel passes. That culture crystallized in the annual Moto Himalaya expeditions and drove development of the Himalayan 450 and Himalayan 750 platforms.",
    verifiedDates: [
      "2016 · First-generation Himalayan purpose-built for mountain passes",
      "Annual · Moto Himalaya guided expeditions out of Leh across Ladakh",
      "2024–2026 · Sherpa 452 & Twin-cylinder Himalayan 750 altitude testing",
    ],
    featuredBikeSlug: "himalayan-450",
    image: "/media/heritage/khardung-la-expedition.jpg",
    imageAlt: "High-altitude motorcycle expedition photograph at Khardung La pass in Ladakh",
    imageCredit: "D.muniappan (Wikimedia Commons)",
    license: "CC BY 4.0",
  },
  {
    id: "650-twin-story",
    chapterNumber: "ROOM 03",
    eraLabel: "1964 — 2017 — 2026",
    title: "The 650 Twin Story",
    subtitle: "From the 1964 Continental GT 250 to Seven Modern Parallel Twins",
    locationLabel: "UK Technology Centre (Bruntingthorpe) & EICMA Milan",
    placardText:
      "Rooted in the 1964 Continental GT 250 café racer and the 1960s Interceptor 700/750 exports, Royal Enfield unveiled its modern 648 cc 270-degree parallel twin at EICMA 2017 alongside chassis engineering by Harris Performance—now anchoring seven India-built models.",
    verifiedDates: [
      "1964 · Continental GT 250 café racer launched in the UK",
      "2015 · Acquisition of Harris Performance & UK Technology Centre",
      "2017 · Interceptor 650 & Continental GT 650 debuted at EICMA Milan",
      "2018 · Custom Continental GT 650 clocked 157 mph runs at Bonneville",
    ],
    featuredBikeSlug: "continental-gt-650",
    image: "/media/heritage/1964-continental-gt-250.jpg",
    imageAlt: "Archival 1964 Royal Enfield Continental GT 250 launch photograph",
    imageCredit: "Royal Enfield Historical Archive (Official Press Material)",
    license: "Archival OEM Media",
  },
  {
    id: "pure-motorcycling",
    chapterNumber: "ROOM 04",
    eraLabel: "CONTEMPORARY RIDING CULTURE",
    title: "Pure Motorcycling",
    subtitle: "Flat-Track Training, Motoverse & Community Garages",
    locationLabel: "Vagator Goa · Big Rock Dirtpark · Global Rider Chapters",
    placardText:
      "From Slide School flat-track oval training on modified Himalayans to Motoverse in Goa and the Garage Café museum in Arpora-Baga, Pure Motorcycling emphasizes tactile engagement, owner repairability, and unhurried mechanical connection.",
    verifiedDates: [
      "2020 · Global Slide School dirt-track programme expansion",
      "Annual · Motoverse (formerly Rider Mania) gathering in Goa",
      "Present · Garage Café Goa & 4,000+ retail/service touchpoints in India",
    ],
    featuredBikeSlug: "super-meteor-650",
    image: "/media/heritage/super-meteor-650-cc.jpg",
    imageAlt: "Royal Enfield Super Meteor 650 highway cruiser photographed outdoors",
    imageCredit: "Wikimedia Commons contributor",
    license: "CC BY-SA 4.0",
  },
];
