export type Decision = {
  title: string;
  body: string;
};

export type CaseStudy = {
  timeline: string;
  problem: string;
  decisions: Decision[];
  didntWork?: Decision;
  results: string[];
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  url: string;
  repoUrl?: string;
  tags: string[];
  highlights: string[];
  caseStudy: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "experimental-aircraft-safety-explorer",
    title: "Experimental Aircraft Safety Explorer",
    description:
      "Interactive analysis tool exploring 8,817 NTSB accident records for experimental amateur-built aircraft (1982-2026). Features fleet overview dashboards, aircraft type comparisons, engine analysis, risk estimation calculator, and accident browser with map integration.",
    image: "/projects/aviation-safety.png",
    url: "https://experimentalaircraftsafety.com",
    tags: ["React", "TypeScript", "Vite", "Recharts", "Leaflet", "Vercel"],
    highlights: [
      "8,817 accidents analyzed with initiator-based classification",
      "8 interactive pages including risk calculator and comparison tool",
      "Custom domain with structured data and SEO optimization",
    ],
    caseStudy: {
      timeline: "2026 – present",
      problem:
        "Pilots and builders choose which experimental aircraft to build or buy partly on its safety record, but the raw NTSB data answers the wrong question. A probable-cause statement usually names the last thing that went wrong, such as the stall or the hard landing. What a builder needs to know is what started the chain.",
      decisions: [
        {
          title: "Classify every accident by its initiator, not its outcome",
          body: "I adopted Ron Wanttaja's methodology: for each accident, find the first event that put the flight on the path to the accident. A stall that follows an engine failure is counted as an engine accident. A hard landing after running out of fuel is counted as fuel exhaustion. Every record gets exactly one of 45 fixed initiator categories, plus an ordered causal chain and the pilot decisions that contributed.",
        },
        {
          title: "Read the narrative instead of matching keywords",
          body: "Keyword rules would have classified thousands of records in minutes, and would have been wrong in exactly the cases that matter. An engine failure caused by maintenance the pilot knowingly deferred is a judgment accident, not a mechanical one. A fuel line routed wrong on a first flight is a construction accident. Those distinctions only show up in the full narrative, so each classification is made from the narrative and the probable cause together.",
        },
        {
          title: "Keep the dataset current without lowering the bar",
          body: "A weekly job pulls new and updated accidents from the NTSB and puts them in a review queue. Accidents still under investigation are skipped until the NTSB publishes a probable cause, then queued again for a full re-classification, because the final cause statement can change the initiator.",
        },
      ],
      results: [
        "8,817 accidents from 1982 to 2026 classified by initiator",
        "8 interactive pages, including a risk estimation calculator and a side-by-side aircraft comparison",
        "Published on its own domain at experimentalaircraftsafety.com",
      ],
    },
  },
  {
    slug: "saint-paul-crime-map",
    title: "Saint Paul Crime Map",
    description:
      "Interactive crime incident map for Saint Paul, MN with filtering by type, neighborhood, and date range. Features automated monthly data ingestion, marker clustering, personal crime dashboards, safety scores, and PDF address safety reports.",
    image: "/projects/crime-map.png",
    url: "https://saintpaulcrimemap.vercel.app",
    tags: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Leaflet",
      "Material UI",
      "Tailwind",
      "NextAuth",
      "Stripe",
    ],
    highlights: [
      "#1 Google ranking for Saint Paul crime data",
      "Automated monthly data pipeline with address geocoding",
      "User accounts with premium tiers and PDF reports",
    ],
    caseStudy: {
      timeline: "2024 – present",
      problem:
        "Saint Paul publishes its crime incidents as public data, but as raw records with approximate locations. A resident who wants to know what is happening around their own block has no practical way to ask that question.",
      decisions: [
        {
          title: "Rebuild geocoding on the city's own street data",
          body: "Incident locations are published as approximate addresses, so where a point lands on the map depends entirely on the geocoder. I rebuilt the pipeline on the city's street-centerline data, with the US Census and Google geocoders as fallbacks, and re-processed every record back to 2014. About 52,000 incidents (21%) moved to corrected positions. Neighborhood labels now come from the official District Council boundaries, which corrected about 34,000 more. Each record stores how it was placed, so accuracy can be audited later.",
        },
        {
          title: "Automate the monthly data load",
          body: "The city publishes new data monthly, and the map is only useful if it keeps up. A companion service now ingests each release, and the month selector updates itself from whatever data is available.",
        },
        {
          title: "Charge for extras, keep the map free",
          body: "To fund continued development, I added Supporter and Pro tiers through Stripe, with a 7-day trial. The free tier stays fully functional. Paid tiers add more saved locations and PDF safety reports for an address.",
        },
        {
          title: "Cache, rate-limit and roll out gradually",
          body: "A caching layer with background warming and invalidation serves map requests, rate limiting backed by Upstash Redis caps abusive ones, and feature flags let me roll new features out gradually.",
        },
      ],
      results: [
        "#1 Google ranking for Saint Paul crime data",
        "Incident data from 2014 to the present, updated monthly",
        "More than 25 major releases in a year, from a simple map to accounts, dashboards and subscriptions",
        "Covered by Jest unit tests and Playwright end-to-end tests",
      ],
    },
  },
  {
    slug: "lights-out-stp",
    title: "Lights Out STP",
    description:
      "Civic tech platform for tracking streetlight outages across Saint Paul using crowdsourced reports. Features city-wide streetlight data mapped with status indicators, theft report correlation, community verification system, and a contributor leaderboard.",
    image: "/projects/lights-out.png",
    url: "https://lights-out-stp.vercel.app",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Supabase",
      "Leaflet",
      "GeoJSON",
      "Playwright",
    ],
    highlights: [
      "40,000+ streetlights mapped with real-time status",
      "Community-driven outage reporting and verification",
      "Theft report correlation with copper wire crime data",
    ],
    caseStudy: {
      timeline: "2026 – present",
      problem:
        "Saint Paul has more than 40,000 streetlights, and outages and copper-wire theft are reported one at a time. I wanted a single map where residents can see which lights are out, confirm each other's reports, and follow repairs.",
      decisions: [
        {
          title: "Give every pole an ID the app owns",
          body: "The city's streetlight layer is wiped and reloaded on each update, and every ID in it is reassigned. Between the February and November 2026 loads, not one ID carried over. Community reports keyed to city IDs would have been orphaned on the first refresh. The app keeps its own registry instead. On every refresh, each pole is matched by its pole number where that is unique (about 99% of poles), then by nearest coordinate within 15 metres. Matched poles keep their ID, new poles get a new one, and retired IDs are never reused.",
        },
        {
          title: "Ship only the data the map draws",
          body: "The raw city layer carries more than the app needs, including staff editing metadata. The published file keeps the five fields the app renders, with coordinates trimmed to six decimals. That keeps the download small and keeps staff metadata out of the public file.",
        },
        {
          title: "Get theft data through records requests",
          body: "There is no public dataset of wire-theft reports. I get them as exports from city records requests, and a script matches each one to a pole so theft and outages can be shown together.",
        },
        {
          title: "Let the community verify reports",
          body: "A single report might be wrong or out of date. Residents vote to confirm or dispute each other's reports. Accounts and reports live in Supabase, with row-level security deciding who can change what.",
        },
      ],
      results: [
        "40,000+ streetlights mapped with outage, theft and repair status",
        "Community reports stay attached to the right pole across city data reloads",
        "Map behaviour covered by Playwright tests",
      ],
    },
  },
  {
    slug: "block-flight",
    title: "Block Flight",
    description:
      "Browser-based voxel bush-flying simulator built from scratch with custom aerodynamics. Procedural simplex-noise terrain streams around the player with biome-based block coloring, while a flyable Super Cub models stall, ground effect, weathercock yaw stability, and dihedral roll for realistic-ish flight.",
    image: "/projects/block-flight.png",
    imageWidth: 1910,
    imageHeight: 894,
    url: "https://block-flight.vercel.app",
    repoUrl: "https://github.com/AlexStarDevelopment/block-flight",
    tags: [
      "TypeScript",
      "Vite",
      "Three.js",
      "WebGL",
      "simplex-noise",
      "Vercel",
    ],
    highlights: [
      "Custom force integrator with stall, ground effect, and stability derivatives",
      "Procedural voxel chunks streamed around the plane with biome coloring",
      "Chase + cockpit cameras with full keyboard flight controls",
    ],
    caseStudy: {
      timeline: "2026",
      problem:
        "A voxel world is cheap to generate and expensive to stream at flying speed. I wanted a bush-flying sim that runs in a browser tab, with a flight model that behaves like an aeroplane and terrain that never visibly pops in.",
      decisions: [
        {
          title: "Move chunk generation off the main thread",
          body: "The first version generated terrain chunks synchronously. Cruising for 15 seconds produced 102 frames longer than 30 ms, with a worst frame of 107 ms. I made the terrain, airport and voxel code pure modules and moved generation to a pool of three Web Workers. The same cruise then ran at 59.9 fps on average, up from 37.6, with no long frames and a worst frame of 27 ms.",
        },
        {
          title: "Load the chunks the plane is flying toward",
          body: "Loading nearest-first wastes effort behind the aircraft. Chunks are scored by distance minus a bonus for lying ahead of the velocity vector, so terrain in the direction of flight arrives first. That removed the need for a separate ready queue.",
        },
        {
          title: "Three detail rings out to 60 km",
          body: "Full voxels are drawn within 256 metres. Beyond that, three lower-detail terrain rings reach 4, 12 and 60 kilometres, with fog covering the far edge. Airports get tall markers so you can plan an approach from tens of kilometres out.",
        },
        {
          title: "Write the flight model from forces, not animation",
          body: "The plane is driven by a force integrator, not scripted motion. It models stall buffet and wing drop, spins, P-factor, ground effect, prop wash over the tail, and thrust that falls with air density at altitude. Prop wash gives the elevator authority at low speed, so on a tail-dragger takeoff the tail can lift first.",
        },
      ],
      didntWork: {
        title: "Instanced trees",
        body: "Drawing trees as instanced meshes is the textbook optimization, so I tried it two ways. Per-chunk instances raised draw calls from 52 to 385. A single global pool still cruised at 21 fps against 32 without it. The greedy mesher was already merging adjacent tree blocks well, so I reverted both.",
      },
      results: [
        "Cruise frame rate up 59%, from 37.6 to 59.9 fps",
        "Long frames during a 15-second cruise down from 102 to 0",
        "Terrain visible to 60 km with no pop-in at cruise speed",
      ],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
