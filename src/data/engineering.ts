export interface EngineeringHotspot {
  id: string;
  label: string;
  componentTag: string;
  detail: string;
  xPct: number;
  yPct: number;
}

export interface EngineeringPillar {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  appliesTo: string[];
  summary: string;
  verifiedSpecs: Array<{ label: string; value: string }>;
  technicalNotes: string[];
  hotspots: EngineeringHotspot[];
  image: string;
  imageAlt: string;
  sourceRef: string;
}

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: "chassis-harris",
    code: "ARCH // 01",
    title: "Harris Performance & Twin-Spar Frames",
    subtitle: "Model-Specific Frame Engineering (Not Shared Across Platforms)",
    appliesTo: [
      "Twin downtube spine frame: Classic 350, Bullet 350, Meteor 350, Hunter 350",
      "Harris double-cradle steel tubular: Interceptor 650, Continental GT 650, Bear 650",
      "Steel twin-spar stressed-member: Himalayan 450, Guerrilla 450",
      "Box-section stressed-member spine: Himalayan 750",
    ],
    summary:
      "Following Royal Enfield's 2015 acquisition of UK chassis specialist Harris Performance (integrated into the UK Technology Centre), frame architecture is engineered per platform duty rather than stretched from a single frame.",
    verifiedSpecs: [
      { label: "Interceptor / GT 650 Wheelbase", value: "1,398 mm (double cradle)" },
      { label: "Himalayan 450 Ground Clearance", value: "230 mm (twin-spar stressed member)" },
      { label: "Super Meteor 650 Seat Height", value: "740 mm (tubular spine cruiser)" },
      { label: "Himalayan 750 Rake / Trail", value: "27.9° / 121.5 mm (box-section spine)" },
    ],
    technicalNotes: [
      "Every 350 cc J-Series bike uses a twin downtube spine frame, while 452 cc Sherpa models use the engine itself as a structural stressed member inside a steel twin-spar lattice.",
      "On the 743 cc Himalayan 750, pressed steel outriggers bolt to a box-section spine with Showa 43 mm cartridge USD suspension offering preload, compression, and rebound adjustment.",
    ],
    hotspots: [
      {
        id: "cradle-head",
        label: "Double-Cradle Steering & Tank Backbone",
        componentTag: "CHASSIS CORE",
        detail:
          "Developed alongside Harris Performance in Leicestershire to balance high-speed straight-line tracking with neutral urban turn-in around 1,398 mm wheelbase.",
        xPct: 44,
        yPct: 38,
      },
      {
        id: "front-braking",
        label: "41 mm Telescopic Forks & 320 mm Rotor",
        componentTag: "FRONT END",
        detail:
          "110 mm front suspension travel paired with 320 mm floating disc and twin-piston ByBre caliper under Bosch Dual-Channel ABS supervision.",
        xPct: 24,
        yPct: 62,
      },
      {
        id: "rear-shocks",
        label: "Twin Coil-Over Gas-Charged Shocks",
        componentTag: "REAR SUSPENSION",
        detail:
          "Twin gas-charged shock absorbers offering 88 mm travel and 5-step preload calibration tailored to loaded roadster/café geometry.",
        xPct: 72,
        yPct: 58,
      },
    ],
    image: "/media/bikes/continental-gt-650/gallery-1.jpg",
    imageAlt: "Royal Enfield Continental GT 650 double-cradle chassis and suspension geometry",
    sourceRef: "Official Royal Enfield India Technical Specifications (2026-12-18)",
  },
  {
    id: "j-series-349",
    code: "POWERTRAIN // 02",
    title: "J-Series 349 cc Long-Stroke Single",
    subtitle: "Counterbalanced Air-Oil Cooled Architecture",
    appliesTo: ["Classic 350", "Bullet 350", "Meteor 350", "Hunter 350", "Goan Classic 350"],
    summary:
      "Introduced with the Meteor 350, the J-Series 349 cc single pairs a long-stroke 72 mm × 85.8 mm geometry with a primary counterbalancer shaft and SOHC 2-valve head, preserving signature low-end thump while curbing primary vibration.",
    verifiedSpecs: [
      { label: "Displacement", value: "349 cc (349.34 cc nominal)" },
      { label: "Bore × Stroke", value: "72 mm × 85.8 mm" },
      { label: "Max Power", value: "20.2 BHP (14.87 kW) @ 6,100 rpm" },
      { label: "Max Torque", value: "27 Nm @ 4,000 rpm" },
    ],
    technicalNotes: [
      "Compression ratio stands at 9.5 : 1 with Electronic Fuel Injection (EFI) and wet sump forced lubrication using SAE 15W-50 semi-synthetic oil.",
      "Paired with a 5-speed constant-mesh gearbox across all 350 models, with Assist & Slipper wet multi-plate clutches fitted on updated Classic 350 and Hunter 350 trims.",
    ],
    hotspots: [
      {
        id: "j-head",
        label: "SOHC 2-Valve Finned Top End",
        componentTag: "VALVETRAIN",
        detail:
          "Single overhead cam 2-valve head mounted on a deeply finned 72 mm bore air-oil cooled barrel designed for heat dissipation in dense urban traffic.",
        xPct: 51,
        yPct: 28,
      },
      {
        id: "j-balancer",
        label: "Primary Counterbalancer Shaft Housing",
        componentTag: "NVH ISOLATION",
        detail:
          "Gear-driven primary balancer shaft suppresses second-order single-cylinder thrum across highway cruising speeds up to 110 km/h.",
        xPct: 40,
        yPct: 52,
      },
      {
        id: "j-clutch",
        label: "5-Speed Case & Wet Multi-Plate Clutch",
        componentTag: "TRANSMISSION",
        detail:
          "Constant-mesh 5-speed gearset housing (updated with Assist & Slipper clutch on Classic 350 and Hunter 350 trims).",
        xPct: 56,
        yPct: 70,
      },
    ],
    image: "/media/bikes/classic-350/engine.png",
    imageAlt: "Royal Enfield 349 cc J-Series air-oil cooled single-cylinder engine studio view",
    sourceRef: "Official Classic 350 & Meteor 350 India Specification Sheets",
  },
  {
    id: "sherpa-452",
    code: "POWERTRAIN // 03",
    title: "Sherpa 452 cc Liquid-Cooled DOHC",
    subtitle: "Ride-by-Wire High-Revving Architecture",
    appliesTo: ["Himalayan 450", "Guerrilla 450"],
    summary:
      "Royal Enfield's first liquid-cooled engine family uses a 452 cc DOHC 4-valve head, 42 mm throttle body with electronic ride-by-wire, semi-dry sump lubrication, and a 6-speed slip-and-assist gearbox.",
    verifiedSpecs: [
      { label: "Displacement", value: "452 cc" },
      { label: "Bore × Stroke", value: "84 mm × 81.5 mm" },
      { label: "Max Power", value: "40.02 PS (29.44 kW) @ 8,000 rpm" },
      { label: "Max Torque", value: "40 Nm @ 5,500 rpm" },
    ],
    technicalNotes: [
      "11.5 : 1 compression ratio and ride-by-wire enable selectable Performance and Eco riding modes without mechanical throttle cable lash.",
      "Note: Himalayan 440 and Scram 440 do NOT use this Sherpa engine—they run the distinct 443 cc air-cooled SOHC long-stroke (81 × 86 mm, 25.4 BHP) 6-speed unit.",
    ],
    hotspots: [
      {
        id: "sherpa-dohc",
        label: "452 cc Liquid-Cooled 4-Valve DOHC Head",
        componentTag: "TOP END",
        detail:
          "Over-square 84 mm × 81.5 mm cylinder tilted forward inside a stressed-member mount to clear steep approach angles and centralize intake airflow.",
        xPct: 62,
        yPct: 26,
      },
      {
        id: "sherpa-case",
        label: "Semi-Dry Sump Crankcase & 6-Speed Slipper",
        componentTag: "CLUTCH & SUMP",
        detail:
          "Semi-dry sump routing shrinks overall engine depth, raising ground clearance to 230 mm on the Himalayan 450 while feeding a 6-speed slip-and-assist clutch.",
        xPct: 45,
        yPct: 55,
      },
      {
        id: "sherpa-header",
        label: "Tucked Under-Sump Exhaust Header",
        componentTag: "EXHAUST ROUTING",
        detail:
          "Stainless steel single header routed close to the lower sump rail to clear rocks during off-road traversal.",
        xPct: 56,
        yPct: 80,
      },
    ],
    image: "/media/bikes/himalayan-450/engine.webp",
    imageAlt: "Royal Enfield Sherpa 452 cc liquid-cooled DOHC single-cylinder engine assembly",
    sourceRef: "Official Himalayan 450 & Guerrilla 450 India Technical Specifications",
  },
  {
    id: "parallel-twin-648",
    code: "POWERTRAIN // 04",
    title: "648 cc 270° Parallel Twin",
    subtitle: "Forged One-Piece 270-Degree Crankshaft",
    appliesTo: [
      "Interceptor 650",
      "Continental GT 650",
      "Super Meteor 650",
      "Shotgun 650",
      "Bear 650",
      "Classic 650",
      "Bullet 650",
    ],
    summary:
      "Air-oil cooled 648 cc SOHC parallel twin using a 270-degree crank phase and balance shaft to blend primary smoothness with an unmistakable irregular exhaust pulse across seven distinct motorcycles.",
    verifiedSpecs: [
      { label: "Displacement", value: "648 cc (647.95 cc)" },
      { label: "Bore × Stroke", value: "78 mm × 67.8 mm" },
      { label: "Standard Output", value: "47 PS (34.6–34.9 kW) @ 7,150–7,250 rpm" },
      { label: "Torque Tuning", value: "52.3 Nm (56.5 Nm on Bear 650 2-into-1)" },
    ],
    technicalNotes: [
      "Compression ratio is 9.5 : 1 with 6-speed constant mesh gearing and wet multi-plate clutch across the twin-cylinder range.",
      "Unlike the Himalayan 750's 743 cc inline twin (83.5 × 67.8 mm, 55 PS), the 648 cc family prioritizes tractable mid-range torque between 5,150 and 5,650 rpm.",
    ],
    hotspots: [
      {
        id: "twin-barrels",
        label: "8-Valve Air-Oil Cooled Finned Twins",
        componentTag: "CYLINDER BANK",
        detail:
          "Broad cooling fins around twin 78 mm cylinders eliminate radiator plumbing while maintaining thermal stability in bumper-to-bumper city riding.",
        xPct: 45,
        yPct: 26,
      },
      {
        id: "twin-cooler",
        label: "Dedicated Fin-Tube Oil Cooler",
        componentTag: "THERMAL CIRCUIT",
        detail:
          "Pressurized oil cools combustion chamber hot spots directly via an isolated front-mounted heat exchanger.",
        xPct: 62,
        yPct: 50,
      },
      {
        id: "twin-crank",
        label: "Forged 270° One-Piece Crankshaft",
        componentTag: "CRANKCASE CORE",
        detail:
          "Uneven 270-degree firing interval mirrors 90° V-twin traction pulse while delivering clean mid-range torque at 5,150 rpm.",
        xPct: 42,
        yPct: 68,
      },
    ],
    image: "/media/bikes/continental-gt-650/engine.png",
    imageAlt: "Royal Enfield 648 cc air-oil cooled parallel-twin engine with oil cooler and dual exhaust headers",
    sourceRef: "Official Interceptor 650, Super Meteor 650, Bear 650 & Bullet 650 Technical PDFs",
  },
];
