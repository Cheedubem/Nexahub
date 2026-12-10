/* ---------------------------------------------------------------------------
 * data/settings.js
 * Analytics (Plausible domain) and search/share descriptions for each page.
 * ------------------------------------------------------------------------- */
"use strict";

(function () {
  var C = window.CONTENT;
  /* Analytics: set a Plausible domain (e.g. "nexahub.com") to turn on privacy-friendly stats. Leave empty for none. */
  C.analytics = { domain: "" };

  /* Search/share descriptions per page */
  C.meta = {
    home: "NexaHub is a design and development studio for brands, interfaces and websites, based in Nigeria.",
    work: "Selected branding, UI/UX and web projects by NexaHub.",
    services: "Brand identity, websites, product design and social media design from one team.",
    blog: "Short, practical articles on branding, interfaces and building websites that last.",
    faq: "Answers to common questions about working with NexaHub: process, timelines, pricing and support.",
    pricing: "Monthly social media design packs for businesses, from ₦25,000 a month, with a quick estimate calculator.",
    contact: "Tell us about your project. A few clicks is plenty to get started."
  };
})();
