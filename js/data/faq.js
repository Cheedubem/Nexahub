/* ---------------------------------------------------------------------------
 * data/faq.js
 * FAQ: categories, questions and which ones show on the home page (faqHome = indexes).
 * ------------------------------------------------------------------------- */
"use strict";

(function () {
  var C = window.CONTENT;
  C.faqCats = ["General", "Process", "Pricing and timelines", "After launch"];
  C.faq = [
    { cat: "General", q: "What does NexaHub do?", a: "NexaHub is a design and development studio. We design brands, interfaces and social media content, and we build websites and web apps, so one team can take an idea from first sketch to launch." },
    { cat: "General", q: "Who do you work with?", a: "Startups, small businesses and individuals who want to look professional and ship something people trust. If you have an idea and need design, development or both, we are a good fit." },
    { cat: "General", q: "Do you do both design and development?", a: "Yes. That is the point of NexaHub. The person designing your interface works alongside the person building it, so nothing gets lost in handover." },
    { cat: "General", q: "Can you work with an existing brand or website?", a: "Yes. We can refresh an existing identity, redesign a site, or add new pages and features that match what you already have." },
    { cat: "Process", q: "How does a project work?", a: "We start with a short intro call, agree the scope, then move through discovery, design, build and launch. You see concepts early and give feedback at each stage." },
    { cat: "Process", q: "What do I need to get started?", a: "Just a rough idea of what you need. The brief form on the contact page takes a few clicks, and we cover the details together on a call, so you do not need a perfect brief." },
    { cat: "Process", q: "How will we communicate?", a: "However suits you best: email, WhatsApp or a call. You choose when you send your brief, and we keep updates clear and regular." },
    { cat: "Pricing and timelines", q: "How long does a project take?", a: "It depends on the scope. A social media kit or logo is usually quicker than a full website or web app. You get a realistic timeline before any work starts." },
    { cat: "Pricing and timelines", q: "How much does a project cost?", a: "We quote each project individually after the intro call, based on what you need. You will know the cost and what is included before work begins." },
    { cat: "After launch", q: "Do I own the final files and code?", a: "You receive the final design files, brand assets and code for the work you commissioned, with guidance on how to use them." },
    { cat: "After launch", q: "Do you offer support after launch?", a: "Yes. We stay on hand after launch for fixes and first improvements, and can continue to support and extend the project if you need it." }
  ];
  C.faqHome = [0, 4, 5, 7, 8, 10];
})();
