/* ---------------------------------------------------------------------------
 * data/projects.js
 * Every project. Newest or most important first; `featured: true` shows it on the home page.
 * ILLUSTRATION ONLY: websites and social-media projects show their illustration. Only projects with `useCover: true` show a cover image.
 * COVER IMAGES: save a 1600x2000 JPG as img/projects/<slug>.jpg (slug = the name below) and it is picked
 * up automatically. The `cover` field is only a fallback; leave it empty for new projects.
 * Empty fields (technologies, date, problem...) are simply not shown.
 * ------------------------------------------------------------------------- */
"use strict";

/* `art` picks a custom thumbnail scene from js/art-motifs.js (optional) */
window.CONTENT.projects = [
  /* In-progress projects: replace summary/overview and add problem, designProcess or engineering, outcome, cover and links as they are ready. Remove inProgress when done. */
  {
    slug: "vantage-ventures",
    art: "dash",
    status: "real",
    featured: true,
    name: "Vantage Ventures",
    category: "web-development",
    date: "",
    summary:
      "An investment platform for tracking and managing investments, built around security, ease of use and analytics.",
    cover: "https://adimonye-chidubem.vercel.app/vantage.jpg",
    technologies: [],
    overview:
      "An investment platform for tracking and managing investments, with a focus on security, ease of use and analytics.",
    problem:
      "Investors often juggle several accounts and spreadsheets, which makes it hard to see where their money is and whether it is safe. The platform needed to feel trustworthy first and powerful second.",
    engineering:
      "Built as a responsive web app with a clear dashboard, portfolio views and analytics. Security-minded patterns shape how sign-in, account data and transactions are presented.",
    outcome:
      "A single place to track and manage investments, with readable analytics and an interface that stays calm even when the data is dense.",
    links: [
      {
        kind: "live",
        label: "Visit live site",
        href: "https://vantage-ventures-official.vercel.app/",
      },
    ],
  },
  {
    slug: "stash",
    art: "share",
    status: "real",
    featured: true,
    name: "Stash",
    category: "full-stack",
    date: "",
    summary:
      "A web version of file-sharing apps like Xender: send files between devices and share them with links.",
    cover: "",
    technologies: [],
    overview:
      "Stash is like Xender for the web. It lets you share files between devices and send them to anyone with a link, with nothing to install.",
    problem:
      "Sharing files across phones, laptops and other people usually means installing an app, using cables or going through chat apps that compress everything. Stash makes it as simple as opening a page.",
    engineering:
      "Built as a web app for fast uploads and downloads, with shareable links for each file. Transfer speed and a very simple interface are the priorities.",
    outcome:
      "Currently in progress. Launch details, screens and results will be added here soon.",
    links: [
      {
        kind: "live",
        label: "Visit Live Site",
        href: "https://stashdev.vercel.app/",
      },
    ],
  },
  {
    slug: "rejuven-glow",
    art: "spa",
    status: "real",
    featured: true,
    name: "Rejuven Glow and Wellness",
    category: "web-development",
    date: "",
    summary:
      "A calm, easy-to-book website for a spa and wellness studio in Abuja, Nigeria.",
    cover: "",
    technologies: [],
    overview:
      "Rejuven Glow and Wellness is a spa in Abuja, Nigeria. The website presents its treatments clearly and makes it easy for new clients to see what is on offer and get in touch.",
    problem:
      "Spa clients decide quickly, often on their phone. The site needed to feel calm and trustworthy, show the treatments without clutter and make booking an enquiry take seconds.",
    engineering:
      "A responsive website with a soft, spacious design, a clear treatment menu and simple contact and booking actions that work well on mobile.",
    outcome:
      "A relaxed, professional home for the spa online, where clients can browse treatments and reach out in a few taps.",
    links: [
      {
        kind: "live",
        label: "Visit live site",
        href: "https://rejuvenglow.vercel.app/",
      },
    ],
  },
  {
    slug: "afrihire",
    art: "jobs",
    status: "real",
    featured: true,
    name: "Afrihire",
    category: "web-development",
    date: "",
    summary:
      "Remote jobs that hire from Africa, paid in dollars. Every listing says up front whether Nigerians can apply, what it pays and how many hours you share with the team.",
    cover: "",
    technologies: [],
    overview:
      "Afrihire is a job board for remote roles that hire from Africa and pay in dollars. Instead of making people dig through job descriptions, every listing states three things up front: whether Nigerians can apply, what the role pays, and how many working hours overlap with the team.",
    problem:
      "Many remote job listings are unclear about who can apply. People from Africa lose time on roles that turn out to exclude them, or have no way to judge pay and time-zone fit before applying.",
    engineering:
      "A fast, searchable job board where eligibility, pay and hours overlap are the first things you see on each listing and can be filtered on, built to work well on mobile data.",
    outcome:
      "A clearer, quicker way for African talent to find remote roles that actually hire from the region.",
    links: [{ kind: "live", label: "Visit live site", href: "" }],
  },
  {
    slug: "wakaa",
    art: "tracker",
    status: "wip",
    inProgress: true,
    featured: true,
    name: "Wakaa",
    category: "full-stack",
    date: "",
    summary:
      "A logistics platform for booking transport, finding available vehicles and tracking deliveries.",
    cover: "",
    technologies: [],
    overview:
      "Wakaa is a logistics platform that makes booking and tracking simple. People can find available transport, book it in a few steps and follow the journey from pickup to delivery.",
    problem:
      "Arranging transport is often slow and uncertain: finding an available vehicle, agreeing details and then not knowing where the goods are. Wakaa brings availability, booking and tracking into one clear flow.",
    engineering:
      "Built as a web platform around three core flows: searching for available transport, booking, and live tracking. The focus is on fast, low-friction booking and status updates people can trust.",
    outcome:
      "Currently in progress. Launch details, screens and results will be added here soon.",
    links: [{ kind: "live", label: "View project", href: "" }],
  },
  {
    slug: "apologia",
    art: "scripture",
    status: "real",
    inProgress: false,
    featured: true,
    name: "Apologia",
    category: "web-development",
    date: "",
    summary:
      "A Catholic apologetics website that teaches people how to explain and defend the Catholic faith.",
    cover: "",
    technologies: ["HTML, CSS, JavaScript, Vercel"],
    overview:
      "Apologia is a Catholic apologetics site that helps people understand and defend the Catholic position, with clear, well-organised teaching they can learn from and share.",
    problem:
      "Good apologetics material is often scattered across books, videos and long articles, which makes it hard for newcomers to learn step by step. Apologia organises it into a clear path.",
    engineering:
      "Built as a content-focused website with readable long-form pages, simple navigation by topic and a calm design that keeps attention on the teaching.",
    outcome:
      "Currently in progress. Launch details, screens and results will be added here soon.",
    links: [
      {
        kind: "live",
        label: "View project",
        href: "https://apologiadev.vercel.app/",
      },
    ],
  },
  {
    slug: "sabitax",
    art: "calc",
    status: "wip",
    inProgress: true,
    featured: true,
    name: "Sabitax",
    category: "full-stack",
    date: "",
    summary:
      "A platform that explains Nigeria’s new tax laws in plain language and calculates your tax from your bank statements.",
    cover: "",
    technologies: [],
    overview:
      "Sabitax teaches Nigerians about the new tax laws in plain language, and can automatically calculate their taxes when they upload their bank statements.",
    problem:
      "Tax rules are confusing, and many people are unsure what they owe or how the new laws affect them. Sabitax explains the rules clearly and removes the manual work of calculating.",
    engineering:
      "Combines an educational section with a calculator that reads bank statement data and applies the tax rules automatically. Careful handling of financial data and clear, readable results are central to the design.",
    outcome:
      "Currently in progress. Launch details, screens and results will be added here soon.",
    links: [{ kind: "live", label: "View project", href: "" }],
  },
  {
    slug: "day-one",
    art: "video",
    status: "wip",
    inProgress: true,
    featured: false,
    name: "Day One",
    category: "web-development",
    date: "",
    summary:
      "A video log platform for recording a short video each day to track your fitness progress.",
    cover: "",
    technologies: [],
    overview:
      "Day One is a video log platform where you record a short video every day to track your fitness progress, so changes you cannot see in the mirror become obvious over time.",
    problem:
      "Progress is hard to notice day to day, and photos or notes rarely tell the full story. A daily video makes consistency easy to keep and progress easy to see.",
    engineering:
      "Built as a web app centred on a simple daily recording flow, a timeline of past entries and easy playback, with the daily habit kept as light as possible.",
    outcome:
      "Currently in progress. Launch details, screens and results will be added here soon.",
    links: [{ kind: "live", label: "View project", href: "" }],
  },
  {
    slug: "percy-consults",
    useCover: true,
    status: "real",
    featured: false,
    name: "Percy Consults",
    category: "branding",
    date: "",
    summary: "Brand identity design for Percy Consults.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/cd95ba223298865.Y3JvcCwxODI2LDE0MjgsMTEzLDQxMQ.jpg",
    technologies: [],
    overview: "Brand identity design for Percy Consults.",
    problem:
      "A consultancy sells credibility. Percy Consults needed an identity that feels established, clear and approachable.",
    designProcess:
      "Focused on a strong monogram-led logo, a measured palette and clean typography, then extended it to documents and digital use.",
    outcome:
      "A professional brand identity that helps Percy Consults look as reliable as the advice it gives.",
    links: [
      {
        kind: "behance",
        label: "View on Behance",
        href: "https://www.behance.net/gallery/223298865/Brand-Identity-Design-Percy-Consults",
      },
    ],
  },
  {
    slug: "helios-dynamics",
    useCover: true,
    status: "real",
    featured: false,
    name: "Helios Dynamics",
    category: "branding",
    date: "",
    summary: "Branding project for Helios Dynamics.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/4471ce240276829.Y3JvcCw0MTQzLDMyNDEsMTE2OSww.png",
    technologies: [],
    overview: "Branding project for Helios Dynamics.",
    problem:
      "Helios Dynamics needed an identity that signals energy, precision and reliability in one mark.",
    designProcess:
      "Started with the name and the idea of a rising sun, explored marks and typography, then built out the colour palette and supporting elements into a small identity system.",
    outcome:
      "A confident, flexible brand identity that works on screen and in print, from the logo to the supporting graphics.",
    links: [
      {
        kind: "behance",
        label: "View on Behance",
        href: "https://www.behance.net/gallery/240276829/Branding-Project-Helios-Dynamics",
      },
    ],
  },
  {
    slug: "bened-studio",
    useCover: true,
    status: "real",
    featured: false,
    name: "Bened Studio",
    category: "branding",
    date: "",
    summary: "Branding work for Bened Studio, a branding agency.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/a1a09c226253625.Y3JvcCwyMDgwLDE2MjYsMCwyMjY.jpg",
    technologies: [],
    overview: "Branding work for Bened Studio, a branding agency.",
    problem:
      "A branding agency has to prove its taste through its own brand. Bened Studio needed an identity that is distinctive without overshadowing the work it presents.",
    designProcess:
      "Explored a restrained identity with a distinctive wordmark, a considered palette and typography that can carry both headlines and fine detail.",
    outcome:
      "A polished studio identity that gives the agency a clear voice and a solid foundation for its portfolio.",
    links: [
      {
        kind: "behance",
        label: "View on Behance",
        href: "https://www.behance.net/gallery/226253625/Bened-Studio-Branding-Agency",
      },
    ],
  },
  {
    slug: "odiukos-kitchen",
    useCover: true,
    status: "real",
    featured: false,
    name: "Odiuko's Kitchen",
    category: "branding",
    date: "",
    summary: "Branding for Odiuko's Kitchen.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/af6add225943913.Y3JvcCwxMzgwLDEwNzksMCww.jpg",
    technologies: [],
    overview: "Branding for Odiuko's Kitchen.",
    problem:
      "A food business has to look appetising and trustworthy at the same time. Odiuko's Kitchen needed a brand that feels warm, homely and professional.",
    designProcess:
      "Developed a logo and colour palette rooted in food and hospitality, paired with friendly typography and applications such as packaging and social graphics.",
    outcome:
      "A warm, recognisable brand that carries from the menu to the packaging and the feed.",
    links: [
      {
        kind: "behance",
        label: "View on Behance",
        href: "https://www.behance.net/gallery/225943913/Branding-Odiukos-Kitchen",
      },
    ],
  },
  {
    slug: "catchy-bakery",
    useCover: true,
    status: "real",
    featured: false,
    name: "Catchy Bakery",
    category: "branding",
    date: "",
    summary: "Brand guidelines, logo and typography for Catchy Bakery.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/8ff952181607775.Y3JvcCwxMTYyLDkwOSwxMjYsNTk4.png",
    technologies: [],
    overview: "Brand guidelines, logo and typography for Catchy Bakery.",
    problem:
      "A bakery's brand should look as good as it tastes, and it needs clear rules so every menu, box and post feels like the same shop.",
    designProcess:
      "Developed the logo, colour palette and typography, then documented them in brand guidelines covering usage, spacing and applications.",
    outcome:
      "A complete, friendly brand system with guidelines that keep every touchpoint consistent.",
    links: [
      {
        kind: "behance",
        label: "View on Behance",
        href: "https://www.behance.net/gallery/181607775/Catchy-Bakery-BrandGuidlines-Logo-Typography",
      },
    ],
  },
  {
    slug: "prestingehub",
    art: "agent",
    status: "real",
    featured: false,
    name: "PrestingeHub",
    category: "social-media",
    date: "",
    summary: "Social media design for real estate agents.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/36c56d223296781.Y3JvcCwzMjQwLDI1MzQsMCwzNTI.jpg",
    technologies: [],
    overview: "Social media design for real estate agents.",
    problem:
      "Real estate agents compete for attention in a crowded feed and need posts that look polished without a designer on call.",
    designProcess:
      "Designed a flexible set of post layouts for listings, announcements and promotions, all built on one grid, one palette and one type system.",
    outcome:
      "A ready-to-use social media kit that keeps agents' content consistent and recognisable.",
    links: [
      {
        kind: "behance",
        label: "View on Behance",
        href: "https://www.behance.net/gallery/223296781/PrestingeHub-Social-Media-Design-Real-Estate-Agents",
      },
    ],
  },
  {
    slug: "living-homes",
    art: "living",
    status: "real",
    featured: false,
    name: "Living Homes",
    category: "social-media",
    date: "",
    summary: "Social media design for a real estate project.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/9e2096221529865.Y3JvcCwxNDAwLDEwOTUsMCwxNTI.jpg",
    technologies: [],
    overview: "Social media design for a real estate project.",
    problem:
      "A new real estate project has to build interest before anything is built, so its social presence needs to sell a lifestyle as well as a property.",
    designProcess:
      "Created launch and promotional posts that lead with imagery and a few clear details, in a clean layout that feels premium and aspirational.",
    outcome:
      "A consistent campaign look across the project's social channels, from announcements to feature posts.",
    links: [
      {
        kind: "behance",
        label: "View on Behance",
        href: "https://www.behance.net/gallery/221529865/Living-Homes-Social-Media-Design-Real-Estate",
      },
    ],
  },
  {
    slug: "real-estate-community",
    art: "estate",
    status: "real",
    featured: false,
    name: "Real Estate Community",
    category: "social-media",
    date: "",
    summary: "Social media design for a real estate community.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/caa813247909007.Y3JvcCwyMTYwLDE2ODksMCww.jpg",
    technologies: [],
    overview: "Social media design for a real estate community.",
    problem:
      "Real estate communities need a steady stream of content that feels credible and welcoming, not like a wall of listings.",
    designProcess:
      "A consistent template system for posts and carousels, with a clean layout, strong property imagery and clear typographic hierarchy so each post is readable at a glance in the feed.",
    outcome:
      "A cohesive set of social media designs the community can reuse and extend without losing its look.",
    links: [
      {
        kind: "behance",
        label: "View on Behance",
        href: "https://www.behance.net/gallery/247909007/Social-Media-Design-Real-Estate-Community",
      },
    ],
  },
  {
    slug: "nexahub-social",
    art: "feed",
    status: "real",
    featured: false,
    name: "NexaHub Social",
    category: "social-media",
    date: "",
    summary: "Social media design for NexaHub, a design agency.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/51b110218786303.Y3JvcCwxNjIwLDEyNjcsMCwxNzY.jpg",
    technologies: [],
    overview: "Social media design for NexaHub, a design agency.",
    problem:
      "An agency's own feed is its shop window, so the social content had to show the standards NexaHub holds for clients.",
    designProcess:
      "Built a content system around the NexaHub palette and type, with templates for announcements, work showcases and tips.",
    outcome:
      "A recognisable, on-brand social presence that is quick to maintain.",
    links: [
      {
        kind: "behance",
        label: "View on Behance",
        href: "https://www.behance.net/gallery/218786303/NexaHub-Design-Agency-Social-Media",
      },
    ],
  },
  {
    slug: "gadget-store",
    art: "gadget",
    status: "real",
    featured: false,
    name: "Gadget Store",
    category: "social-media",
    date: "",
    summary: "Social media design for a gadget store.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/13c910220651437.Y3JvcCwxNjIwLDEyNjcsMCwxNzY.jpg",
    technologies: [],
    overview: "Social media design for a gadget store.",
    problem:
      "Gadget buyers scroll fast. The posts had to make products look desirable and prices and offers easy to read in a second.",
    designProcess:
      "Product-led layouts with bold type, strong contrast and a clear call to action, built into reusable templates for new arrivals and promotions.",
    outcome:
      "A punchy set of social designs that put products first and make promotions easy to spot.",
    links: [
      {
        kind: "behance",
        label: "View on Behance",
        href: "https://www.behance.net/gallery/220651437/Gadget-Store-Social-Media-Design",
      },
    ],
  },
  {
    slug: "outech-secure",
    art: "secure",
    status: "real",
    featured: false,
    name: "Outech Secure",
    category: "social-media",
    date: "",
    summary: "Social media design for Outech Secure, a car tracking service.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/52a8f4216907251.Y3JvcCwxMjk2LDEwMTMsMCwxNDE.jpg",
    technologies: [],
    overview: "Social media design for Outech Secure, a car tracking service.",
    problem:
      "Car tracking is about trust and peace of mind, so the content had to explain the service clearly without feeling cold or technical.",
    designProcess:
      "Combined clear explanatory graphics with a confident, security-minded palette, using consistent layouts for features, tips and offers.",
    outcome:
      "Social content that communicates the service simply and makes the brand look dependable.",
    links: [
      {
        kind: "behance",
        label: "View on Behance",
        href: "https://www.behance.net/gallery/216907251/Outech-Secure-Car-Tracking-Social-Media-Design",
      },
    ],
  },
  {
    slug: "swift-exchange",
    art: "swap",
    status: "real",
    featured: false,
    name: "Swift Exchange",
    category: "social-media",
    date: "",
    summary: "Social media design for Swift Exchange, a currency exchange.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/2a0504216910009.Y3JvcCwxNjIwLDEyNjcsMCwxNzY.jpg",
    technologies: [],
    overview: "Social media design for Swift Exchange, a currency exchange.",
    problem:
      "Currency exchange customers want speed and trust. The posts needed to present rates and offers clearly and look credible.",
    designProcess:
      "Clean, number-forward layouts with a clear hierarchy for rates and calls to action, in a palette that signals speed and reliability.",
    outcome:
      "A consistent set of social media designs that make rates and offers easy to read.",
    links: [
      {
        kind: "behance",
        label: "View on Behance",
        href: "https://www.behance.net/gallery/216910009/Swift-Exchange-Currency-Exchange-Social-Media-Design",
      },
    ],
  },
];
