/* ---------------------------------------------------------------------------
 * data/pricing.js
 * Rates for the monthly social media estimate page (#/pricing).
 * Source: the "NexaHub Monthly Social Media Packages" Canva page. Edit prices and lists here and the
 * calculator updates itself.
 *
 *   intro    lines shown above the packs
 *   plans    the monthly packs (pick one). `designs` is shown under the price.
 *   extra    optional pack of additional designs (stepper). Leave out to hide.
 *   addons   optional extras. `once: true` = charged one time, not every month. Empty list hides the section.
 *   terms    how many months, and the discount for it (0.05 = 5% off). Set a discount to 0 to remove it.
 *
 * The extra designs, add-ons and discounts are SAMPLE numbers (only the five pack prices come from your Canva page).
 * Replace them, then set `extrasSample: false`.
 * ------------------------------------------------------------------------- */
"use strict";

(function () {
  window.CONTENT.pricing = {
    sample: false, // true shows a "Sample rates" banner for the whole page
    extrasSample: true, // true flags the extras and discounts below as placeholders (pack prices are real). Set to false once they are your real rates.
    currency: "₦",
    intro: [
      "Every pack includes free national holiday and event posts, even when several holidays fall in the same month.",
      "Your content style (Pro Tips, Did You Know, testimonials, promos) is agreed with you to suit your brand."
    ],
    defaultPlan: "growth",
    plans: [
      { id: "starter", name: "Starter Pack", tag: "Steady and simple", price: 25000, designs: "",
        items: ["1 static post per week", "Free national holiday and event posts"] },
      { id: "consistency", name: "Consistency Pack", tag: "Steady and simple", price: 35000, designs: "Approx. 9 designs per month",
        items: ["2 static posts per week", "Free national holiday and event posts"] },
      { id: "growth", name: "Growth Pack", tag: "Start storytelling", price: 65000, designs: "Approx. 16 designs per month",
        items: ["2 static posts per week", "1 carousel per week", "Free national holiday and event posts"] },
      { id: "pro", name: "Business Pro", tag: "Content engine", price: 100000, designs: "Approx. 28 designs per month",
        items: ["2 carousels per week", "2 static posts per week", "1 quote, stat or tip post per week", "Free national holiday and event posts"] },
      { id: "premium", name: "Premium Partner", tag: "Your in-house designer", price: 150000, designs: "Approx. 34 designs per month",
        items: ["2 carousels per week", "3 static posts per week", "1 quote, stat or tip post per week", "Free national holiday and event posts"] }
    ],
    extra: { label: "Extra designs", desc: "A pack of 4 additional designs in the same month.", pack: 4, price: 16000 },
    addons: [
      { id: "carousel", label: "Extra carousels", desc: "4 more swipeable carousel posts each month.", price: 25000 },
      { id: "stories", label: "Story sets", desc: "Branded story sequences for launches and offers.", price: 12000 },
      { id: "covers", label: "Video and reel covers", desc: "Consistent cover frames for your short videos.", price: 10000 },
      { id: "captions", label: "Caption writing", desc: "Captions and hashtags written for each design.", price: 20000 },
      { id: "calendar", label: "Content calendar", desc: "A planned month of ideas and posting dates.", price: 15000 },
      { id: "scheduling", label: "Scheduling and posting", desc: "We queue your posts so you do not have to.", price: 25000 },
      { id: "brandkit", label: "Brand kit refresh", desc: "Colours, fonts and templates tidied for social. One-time.", price: 40000, once: true },
      { id: "highlights", label: "Highlight covers", desc: "A matching set of profile highlight icons. One-time.", price: 10000, once: true }
    ],
    terms: [
      { months: 1, discount: 0, label: "1 month" },
      { months: 3, discount: 0.05, label: "3 months" },
      { months: 6, discount: 0.1, label: "6 months" }
    ]
  };
})();
