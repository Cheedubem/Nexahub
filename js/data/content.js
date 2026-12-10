/* ---------------------------------------------------------------------------
 * data/content.js
 * Site details, socials, services, process, capabilities, categories, toolkit and about text.
 * Projects, FAQ, packages, testimonials, meta and blog posts live in their own files in this folder.
 * ------------------------------------------------------------------------- */
"use strict";

window.CONTENT = {
  site: {
    name: "NexaHub",
    title: "Digital agency",
    headline: "Brands and products worth remembering.",
    tagline: "NexaHub is a design and development studio. We shape the brand, design the interface and build the website, so one team carries your idea from first sketch to launch.",
    location: "Nigeria",
    email: "chidubemadimonye@gmail.com",
    // state: "reachable" | "open" | "limited" | "closed"
    availability: { state: "open", note: "Available for freelance." },
    // Contact form: FormSubmit forwards submissions to the email in the URL (one-time activation email on first use).
    // If sending fails, the form offers a pre-filled email instead and never fakes success.
    formEndpoint: "https://formsubmit.co/ajax/chidubemadimonye@gmail.com"
  },

  socials: [
    { id: "behance", label: "Behance", href: "https://www.behance.net/cheedubem" },
    { id: "github", label: "GitHub", href: "https://github.com/Cheedubem" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/adimonyechidubem" },
    { id: "whatsapp", label: "WhatsApp", href: "https://wa.link/54i4m4" }
  ],

  services: [
    { title: "Web development", text: "Fast, accessible websites and web apps, hand-built with modern front-end tools and a dependable back end when the project needs one." },
    { title: "UI/UX design", text: "Interfaces designed around the people who use them: user flows, wireframes, polished visual design and clickable prototypes." },
    { title: "Branding & social media", text: "Logos, brand guidelines and social content that give a business one clear, consistent voice on every channel." }
  ],

  // time and gets are draft wording: adjust to match how you really work. Keep gets at 2 items per step.
  process: [
    { title: "Discover", time: "1 week", gets: ["Written brief and scope", "Clear timeline and quote"], text: "We start with your business, your audience and what a good result looks like, then agree the scope before any design begins." },
    { title: "Design", time: "1 to 2 weeks", gets: ["Concepts you can react to", "Revisions, round by round"], text: "Identity, interface and user flows come together as concepts you can react to, refined with your feedback round by round." },
    { title: "Build", time: "1 to 3 weeks", gets: ["Fast, accessible, responsive build", "Content and back end set up"], text: "Clean, fast, accessible front ends, built from the approved designs, with the back end and content setup to match." },
    { title: "Launch", time: "Final days", gets: ["Tested on real devices", "Files, guidance and support"], text: "We ship, check everything on real devices, hand over files and guidance, and stay on hand for the first improvements." }
  ],

  // bestFor, timeline and tools are draft wording: adjust to match how you really work.
  capabilities: [
    { id: "web", label: "Web development", blurb: "Fast, accessible sites and web apps, built with modern front-end tools and a solid back end when needed.",
      deliverables: ["Marketing sites and landing pages", "Web apps and dashboards", "CMS and content setup", "Performance and accessibility checks"],
      bestFor: "Businesses that need a fast, dependable site", timeline: "3 to 6 weeks", tools: "HTML, CSS, JavaScript, Node.js" },
    { id: "ui", label: "UI/UX design", blurb: "Interfaces designed around real users: structure first, then flows, wireframes, visual design and prototypes.",
      deliverables: ["User flows and wireframes", "High-fidelity interface design", "Interactive prototypes", "Design systems and handoff"],
      bestFor: "Products and apps that need clear flows", timeline: "3 to 6 weeks", tools: "Wireframes, prototypes, design systems" },
    { id: "brand", label: "Branding", blurb: "Identities that give a business a clear, consistent voice, from logo to the guidelines that keep it consistent.",
      deliverables: ["Logo and mark", "Colour and typography", "Brand guidelines", "Stationery and collateral"],
      bestFor: "New and growing businesses", timeline: "2 to 4 weeks", tools: "Logo, type, colour, guidelines" },
    { id: "social", label: "Social media design", blurb: "Post and campaign design that looks like one brand across every channel.",
      deliverables: ["Post and carousel templates", "Campaign visuals", "Story and cover layouts", "Content kits for your team"],
      bestFor: "Brands that post regularly", timeline: "1 to 2 weeks", tools: "Templates, carousels, campaign kits" }
  ],

  categories: {
    "ui-ux": "UI/UX Design",
    "web-development": "Web Development",
    "branding": "Branding",
    "social-media": "Social Media Design",
    "product-design": "Product Design",
    "experiments": "Experiments",
    "full-stack": "Full-stack"
  },

  // Filled in by data/projects.js, data/faq.js and data/posts/*.js
  projects: [],
  posts: [],


  // kind: "functional" = a real working demo below. "concept" = idea only, never presented as working.
  experiments: [
    { slug: "contrast-checker", kind: "functional", title: "Contrast checker",
      description: "Pick two colours and get the WCAG contrast ratio with AA and AAA results.",
      technologies: ["JavaScript", "WCAG"] },
    { slug: "easing-playground", kind: "functional", title: "Easing playground",
      description: "Drag cubic-bezier values and watch the motion they produce.",
      technologies: ["CSS", "JavaScript"] },
    { slug: "case-study-reader", kind: "concept", title: "Keyboard-first case study reader",
      description: "Concept only, not built: step through a case study section by section with the keyboard.",
      technologies: ["Concept"] }
  ],

  /* Toolkit groups. Keep every group at an even number of tools (2 or 4) so the grid has no lone card. */
  stack: [
    { title: "Core web", items: [
      { name: "HTML", mark: "</>", role: "Semantic markup" }, { name: "CSS", mark: "{ }", role: "Layout and motion" }, { name: "JavaScript", mark: "JS", role: "Interaction" }, { name: "Tailwind CSS", mark: "Tw", role: "Utility styling" } ] },
    { title: "Apps and APIs", items: [
      { name: "React", mark: "Re", role: "Component UIs" }, { name: "Node.js", mark: "No", role: "Server runtime" }, { name: "Express", mark: "Ex", role: "APIs and routing" }, { name: "MongoDB", mark: "Mg", role: "Document database" } ] },
    { title: "Design and workflow", items: [
      { name: "Graphic design", mark: "Ds", role: "Brand and social visuals" }, { name: "Git", mark: "Gt", role: "Version control" } ] }
  ],


  // Empty strings are skipped. Add background, philosophy, timeline and interests when you want them shown.
  about: {
    story: [
      "NexaHub began with a simple frustration: too many good ideas get weaker as they pass from designer to developer. Intent gets lost in handover, details get rebuilt from screenshots, and the finished product drifts away from the original vision.",
      "So we work as one team. The person shaping your brand and interface sits next to the person building it, which means decisions are made once, tested early and carried through to launch."
    ],
    principles: [
      { title: "Design that ships", text: "Every concept is drawn with the build in mind, so what you approve is what goes live." },
      { title: "Built to last", text: "Clean, documented, accessible code that your team can read and extend." },
      { title: "Plain communication", text: "Clear scope, honest timelines and regular check-ins, with no jargon." }
    ],
    shared: ["One brief", "One review loop", "One clean handover", "One accountable team"],
    design: ["Brand identity", "Interface design", "Illustration", "Social content"],
    engineering: ["Front-end builds", "Back-end and data", "Performance", "Accessibility"]
  }
};
