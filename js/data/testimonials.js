/* ---------------------------------------------------------------------------
 * data/testimonials.js
 * Testimonials. Entries with `sample: true` show a "Sample" tag: replace with real ones.
 * ------------------------------------------------------------------------- */
"use strict";

(function () {
  var C = window.CONTENT;
  /* Testimonials: add real client quotes only. The section stays hidden while this list is empty.
     Example: { quote: "…", name: "Name", role: "Role, Company" } */
  /* SAMPLE testimonials for layout only. Paste real ones in the same shape and delete `sample: true`
     (that flag shows the small "Sample" tag). Fields: quote, name, role, project (optional tag). */
  C.testimonials = [
    {
      quote:
        "NexaHub took our scattered ideas and turned them into a brand and website that finally feel like us. Everything was explained clearly, delivered on time, and the handover was effortless.",
      name: "Wakaa",
      role: "Founder, Company",
      project: "Website",
      sample: false,
    },
    {
      quote:
        "Design and development under one roof made all the difference. No lost details between mockup and launch, and the site is fast on every device.",
      name: "Rejuva Glow",
      role: "Marketing Lead, Company",
      project: "Website",
      sample: false,
    },
    {
      quote:
        "Clear communication from the first call to launch day. We always knew what was happening next, and the final result exceeded what we pictured.",
      name: "Apologia",
      role: "Founder, Company",
      project: "UI/UX design",
      sample: false,
    },
  ];
})();
