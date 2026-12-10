/* ---------------------------------------------------------------------------
 * data/packages.js
 * Service packages shown on the Services page. Add a `price` string to show a price.
 * ------------------------------------------------------------------------- */
"use strict";

(function () {
  var C = window.CONTENT;
  /* Packages: draft scope, timelines and wording. Add a `price` string (e.g. "From $800") to show a price;
     without one the card reads "Quote after a short call". */
  C.packages = [
    { name: "Brand identity", forWho: "New and growing businesses that need a look people remember.", time: "2 to 4 weeks", price: "",
      items: ["Logo and variations", "Colour palette and typography", "Brand guidelines document", "Social profile kit"] },
    { name: "Website", forWho: "Businesses and creators who need a fast site that does its job.", time: "3 to 6 weeks", price: "",
      items: ["Custom design for every page", "Responsive, accessible build", "Performance and basic SEO setup", "Contact form or CMS if needed", "Launch support"] },
    { name: "Product and app design", forWho: "Teams shaping a new product or reworking an existing one.", time: "3 to 6 weeks", price: "",
      items: ["User flows and wireframes", "Interface design for key screens", "Clickable prototype", "Starter design system"] },
    { name: "Social media kit", link: { href: "#/pricing", label: "Estimate monthly cost" }, forWho: "Brands that post often and want it to look like one voice.", time: "1 to 2 weeks", price: "",
      items: ["5 to 10 post templates", "Story templates and highlight covers", "Short usage guide", "Editable source files"] }
  ];
})();
