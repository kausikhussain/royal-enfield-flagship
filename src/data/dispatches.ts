export interface DispatchArticle {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  readTime: string;
  location: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  photoCredit: string;
  photoLicense: string;
  sourceAttribution: string;
  sourceUrl: string;
  keyFacts: Array<{ label: string; value: string }>;
  bodyParagraphs: string[];
}

export const DISPATCHES: DispatchArticle[] = [
  {
    slug: "bonneville-salt-flats-gt-650",
    category: "Racing & Speed Trials",
    title: "157 mph on the Bonneville Salt Flats",
    subtitle: "How a prepared Continental GT 650 twin chased class records in Utah (August 2018)",
    dateLabel: "August 2018 · Historical Record",
    readTime: "4 min read",
    location: "Wendover, Utah, USA",
    excerpt:
      "In August 2018, an S&S Cycle-prepared Royal Enfield Continental GT 650 piloted by 18-year-old Cayla Rivas exceeded 150 mph across multiple runs, peaking at 157 mph on the Bonneville salt crust.",
    image: "/media/heritage/bonneville-salt-flats.jpg",
    imageAlt: "Motorcycle land-speed racing on the Bonneville Salt Flats in Utah",
    photoCredit: "Bureau of Land Management Utah (Public Domain)",
    photoLicense: "Public Domain",
    sourceAttribution: "Royal Enfield Official Bonneville Salt Flats Chronicle & Press Archive",
    sourceUrl: "https://www.royalenfield.com/in/en/our-world/media/",
    keyFacts: [
      { label: "Rider", value: "Cayla Rivas" },
      { label: "Platform", value: "Modified Continental GT 650" },
      { label: "Recorded Peak", value: "Up to 157 mph" },
      { label: "Venue", value: "Bonneville Salt Flats, Utah" },
    ],
    bodyParagraphs: [
      "Ahead of the commercial rollout of the 650 Twins, Royal Enfield partnered with American powertrain specialist S&S Cycle and Harris Performance to test the high-RPM structural endurance of the new 648 cc parallel-twin crankcases on open salt.",
      "Stripped for aerodynamic salt-flat running with a stretched swingarm, custom fairings, and race-tuned internals around the 270-degree crankshaft, the Continental GT 650 chassis proved remarkably stable at velocities well over double road-going speeds.",
      "Piloted by 18-year-old land-speed specialist Cayla Rivas in August 2018, the machine eclipsed 150 mph across multiple certification passes and touched 157 mph—demonstrating the mechanical headroom engineered into the Chennai-built twin.",
    ],
  },
  {
    slug: "madras-motors-1955-assembly",
    category: "Manufacturing",
    title: "From Redditch Ordnance to Tiruvottiyur, 1955",
    subtitle: "The founding of Enfield of India and seven decades of unbroken Tamil Nadu production",
    dateLabel: "1955 – 2026 · Industrial History",
    readTime: "5 min read",
    location: "Chennai, Tamil Nadu",
    excerpt:
      "When the Indian Army placed an order for 800 350 cc Bullets in the mid-1950s, Madras Motors partnered with Redditch to build Enfield India's first assembly lines in Chennai.",
    image: "/media/heritage/madras-bullet-kathgodam.jpg",
    imageAlt: "Royal Enfield Bullet 350 photographed in Kathgodam, Uttarakhand, India",
    photoCredit: "Wikimedia Commons contributor (CC BY-SA 4.0)",
    photoLicense: "CC BY-SA 4.0",
    sourceAttribution: "Royal Enfield Since 1901 Historical Archive",
    sourceUrl: "https://www.royalenfield.com/in/en/our-world/since-1901/",
    keyFacts: [
      { label: "Partnership Year", value: "1955 (Enfield India)" },
      { label: "First Facility", value: "Tiruvottiyur, Madras" },
      { label: "Modern Plants", value: "Oragadam (2013) & Vallam Vadagal (2017)" },
      { label: "Artisan Craft", value: "Hand-painted Madras pinstripes" },
    ],
    bodyParagraphs: [
      "Madras Motors began importing complete British Royal Enfield motorcycles into post-independence India before joining forces with the Redditch factory in 1955 to form Enfield of India.",
      "Initially assembling knocked-down 350 cc Bullet kits at Tiruvottiyur on the northern edge of Madras, local tooling quickly transitioned to complete Indian manufacture—keeping the classic single-cylinder engine alive decades after British motorcycle factories shuttered in the 1960s and 1970s.",
      "Today, Oragadam and Vallam Vadagal near Chennai serve as Royal Enfield's primary global engineering and manufacturing centers, yet select Heritage tanks still pass beneath the steady sable brushes of Tamil Nadu pinstripe painters.",
    ],
  },
  {
    slug: "moto-himalaya-expeditions",
    category: "Expeditions",
    title: "Moto Himalaya & High-Altitude Testing",
    subtitle: "Why Ladakh's extreme passes remain Royal Enfield's primary proving ground",
    dateLabel: "Marquee Expedition · Ladakh",
    readTime: "4 min read",
    location: "Leh · Pangong Tso · Hanle · Umling La",
    excerpt:
      "Thin mountain air, river crossings, and glacial scree above 5,000 metres expose weaknesses in fuelling, suspension heat dissipation, and frame geometry faster than any dyno cell.",
    image: "/media/heritage/khardung-la-expedition.jpg",
    imageAlt: "Motorcycle expedition riders ascending Khardung La mountain pass",
    photoCredit: "D.muniappan (Wikimedia Commons)",
    photoLicense: "CC BY 4.0",
    sourceAttribution: "Royal Enfield Official Rides Calendar & Himalayan Technical Briefs",
    sourceUrl: "https://www.royalenfield.com/in/en/rides-calendar/",
    keyFacts: [
      { label: "Marquee Programme", value: "Moto Himalaya" },
      { label: "Key Corridors", value: "Leh, Pangong Tso, Hanle, Umling La" },
      { label: "Platform Proving", value: "Himalayan 440, 450 & 750" },
      { label: "Clearance Envelope", value: "205 mm – 230 mm" },
    ],
    bodyParagraphs: [
      "Riding a motorcycle from 3,500 metres in Leh across high-altitude passes approaching 5,800 metres starves naturally aspirated combustion of oxygen while subjecting fork seals and rear shock dampers to hours of relentless washboard chatter.",
      "Royal Enfield formalised this riding tradition through its annual Moto Himalaya marquee rides—bringing production motorcycles and riders together across Zanskar, Spiti, and eastern Ladakh.",
      "Feedback from both riders and factory test crews directly shaped the Himalayan 450's 230 mm ground clearance, ride-by-wire altitude compensation, and 17-litre range as well as the twin-cylinder Himalayan 750's Showa cartridge forks.",
    ],
  },
  {
    slug: "1964-continental-gt-250-lineage",
    category: "Heritage",
    title: "Ace Cafe to Redditch: The 1964 GT 250",
    subtitle: "The original red café racer that inspired today's 648 cc Continental GT 650",
    dateLabel: "1964 – 2026 · Design Lineage",
    readTime: "4 min read",
    location: "Redditch & London, United Kingdom",
    excerpt:
      "Unveiled in 1964 with a fibreglass race tank, clip-on bars, and a 5-speed gearbox, the Continental GT 250 proved Royal Enfield could build factory-finished café racers.",
    image: "/media/heritage/1964-continental-gt-250.jpg",
    imageAlt: "Official archival launch photo of the 1964 Royal Enfield Continental GT 250",
    photoCredit: "Royal Enfield Historical Archive",
    photoLicense: "Archival OEM Press Image",
    sourceAttribution: "Royal Enfield Continental GT Official Backstory Archive",
    sourceUrl: "https://www.royalenfield.com/in/en/motorcycles/continental-gt/",
    keyFacts: [
      { label: "Launch Year", value: "1964 (GT 250)" },
      { label: "Signature Run", value: "John o' Groats to Land's End" },
      { label: "Modern Successor", value: "Continental GT 650" },
      { label: "Current Displacement", value: "648 cc (270° Twin)" },
    ],
    bodyParagraphs: [
      "During Britain's café racer era of the early 1960s, young riders modified roadsters by hand with clip-ons and rear-sets. In 1964, Royal Enfield answered directly from the factory floor with the bright-red Continental GT 250.",
      "Backed by an endurance run from John o' Groats to Land's End in under 24 hours, the little 250 cemented the 'GT' badge around low clip-on handlebars, tucked tanks with knee recesses, and rev-happy road performance.",
      "After the 535 cc single-cylinder revival in 2013—the first bike shaped with Harris Performance—the 648 cc Continental GT 650 brought twin-cylinder smoothness to the classic café silhouette.",
    ],
  },
  {
    slug: "harris-performance-uktc-chassis",
    category: "Craftsmanship & Chassis",
    title: "Harris Performance & the UK Technology Centre",
    subtitle: "How British race-frame geometry transformed modern Royal Enfield handling",
    dateLabel: "2015 – 2026 · Engineering",
    readTime: "4 min read",
    location: "Bruntingthorpe, Leicestershire, UK",
    excerpt:
      "Acquiring legendary race-frame fabricator Harris Performance in 2015 embedded European chassis testing and geometry discipline into the UK Technology Centre.",
    image: "/media/heritage/interceptor-650-cc.jpg",
    imageAlt: "Royal Enfield Interceptor 650 profile showcasing steel double-cradle chassis",
    photoCredit: "Wikimedia Commons contributor (CC BY-SA 4.0)",
    photoLicense: "CC BY-SA 4.0",
    sourceAttribution: "Royal Enfield UKTC & Technical Documentation",
    sourceUrl: "https://www.royalenfield.com/in/en/our-world/",
    keyFacts: [
      { label: "Acquisition Year", value: "2015 (Harris Performance)" },
      { label: "Test Proving Ground", value: "Bruntingthorpe, UK" },
      { label: "Key Chassis Output", value: "650 Twin Double Cradle" },
      { label: "Tribute Paint", value: "Bruntingthorpe Blue (Classic 650)" },
    ],
    bodyParagraphs: [
      "Founded by Lester Harris, Stephen Harris, and Stephen Bayford, Harris Performance spent decades fabricating GP frames and endurance racing chassis in Britain before teaming up with Royal Enfield on the Continental GT 535.",
      "Following Royal Enfield's outright acquisition of the firm in 2015, Harris engineers formed the backbone of the UK Technology Centre at Bruntingthorpe—a test track immortalized on the Classic 650's Bruntingthorpe Blue tank livery.",
      "The double-cradle steel frame developed for the Interceptor 650 and Continental GT 650 balanced neutral steering trail with effortless high-speed composure, establishing the foundation for Royal Enfield's modern global expansion.",
    ],
  },
  {
    slug: "slide-school-flat-track-culture",
    category: "Riding Culture",
    title: "Slide School & Flat-Track Mastery",
    subtitle: "Learning traction, counter-steering, and rear-wheel control on clay ovals",
    dateLabel: "2020 – Present · Training",
    readTime: "4 min read",
    location: "Bengaluru · Goa · Global Dirt Ovals",
    excerpt:
      "Built around stripped-down Himalayan flat trackers fitted with 18-inch wheels and removed front brakes, Slide School demystifies controlled rear-wheel sliding for street and adventure riders.",
    image: "/media/heritage/continental-gt-650-cc.jpg",
    imageAlt: "Royal Enfield Continental GT 650 twin-cylinder machine",
    photoCredit: "Wikimedia Commons contributor (CC BY-SA 4.0)",
    photoLicense: "CC BY-SA 4.0",
    sourceAttribution: "Royal Enfield Slide School & Motorsport Archive",
    sourceUrl: "https://www.royalenfield.com/in/en/rides-calendar/",
    keyFacts: [
      { label: "Training Format", value: "Flat-Track Dirt Oval" },
      { label: "Training Machines", value: "FT 411 / Himalayan Trackers" },
      { label: "Core Skill", value: "Throttle-steered counter-sliding" },
      { label: "Signature Festival", value: "Motoverse, Goa" },
    ],
    bodyParagraphs: [
      "Flat-track racing has long been the secret training school of road racers worldwide, teaching riders to modulate throttle rather than fear rear-wheel slip on loose surfaces.",
      "Launched globally from 2020 onward and highlighted annually at Motoverse in Goa, Royal Enfield Slide School uses specially adapted Himalayan flat-trackers equipped with matched 18-inch wheels, flat-track bars, and free-flowing exhausts.",
      "By isolating body positioning, vision through the apex, and rear-brake trail entry on controlled dirt ovals, the programme helps everyday street and tour riders gain instinctive composure when tarmac turns to gravel.",
    ],
  },
];

export function getDispatchBySlug(slug: string): DispatchArticle | undefined {
  return DISPATCHES.find((d) => d.slug === slug);
}
