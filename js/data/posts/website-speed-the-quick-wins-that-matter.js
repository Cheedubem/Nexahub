/* ---------------------------------------------------------------------------
 * data/posts/website-speed-the-quick-wins-that-matter.js
 * Blog post. Category: web-development. Published: 2026-10-02. Block types: p, h, q, ul, steps, vs, swatches, stats, tip, table, checklist, timeline, proportion, contrast, example.
 * ------------------------------------------------------------------------- */
"use strict";

window.CONTENT.posts.push({
  "slug": "website-speed-the-quick-wins-that-matter",
  "img": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=70",
  "credit": "Luke Chesser",
  "cat": "web-development",
  "tag": "Web development",
  "date": "2026-10-02",
  "title": "Website speed: the quick wins that matter",
  "excerpt": "Slow pages lose visitors and rankings. Most of the gains come from a handful of simple fixes, none of which need a rebuild.",
  "body": [
    {
      "p": "People leave slow websites, and they do it quickly. On a mobile connection, even a second or two of extra waiting can be the difference between someone reading your page and closing it. Speed is not a technical nicety. It is part of the experience, and it affects how search engines rank you."
    },
    {
      "h": "Start by measuring"
    },
    {
      "p": "Before changing anything, find out where you stand. Free tools such as Lighthouse in Chrome and PageSpeed Insights show how fast your pages load and what slows them down. Test on a throttled mobile connection, since that is closer to what many visitors experience."
    },
    {
      "h": "Fix the images first"
    },
    {
      "p": "Images are usually the heaviest part of a page. A few changes make a large difference:"
    },
    {
      "table": {
        "head": [
          "Quick win",
          "Effort",
          "Impact"
        ],
        "rows": [
          [
            "Resize and compress images",
            "Low",
            "High"
          ],
          [
            "Lazy-load below the fold",
            "Low",
            "Medium"
          ],
          [
            "Remove unused scripts",
            "Medium",
            "High"
          ],
          [
            "Turn on caching and a CDN",
            "Low",
            "Medium"
          ]
        ]
      }
    },
    {
      "ul": [
        "Resize images to the size they are actually shown",
        "Use modern formats like WebP or AVIF",
        "Compress them, since most photos tolerate more compression than you expect",
        "Lazy-load images that are below the first screen",
        "Set width and height so the layout does not jump while loading"
      ]
    },
    {
      "q": "The fastest request is the one you never make."
    },
    {
      "h": "Send less code"
    },
    {
      "p": "Every script and stylesheet has to be downloaded and processed. Remove libraries you no longer use, avoid loading entire frameworks for a small effect and defer anything that is not needed immediately. Third-party widgets, chat boxes and trackers are common culprits, so keep only the ones that earn their place."
    },
    {
      "vs": {
        "no": {
          "t": "Heavy page",
          "items": [
            "Full-size photos scaled down by CSS",
            "Five tracking scripts",
            "Four font families",
            "Everything loads at once"
          ]
        },
        "yes": {
          "t": "Light page",
          "items": [
            "Images sized and compressed",
            "Only the scripts you use",
            "One or two font families",
            "Below-the-fold content loads later"
          ]
        }
      }
    },
    {
      "h": "Be careful with fonts"
    },
    {
      "p": "Custom fonts add elegance and weight. Limit yourself to one or two families, load only the weights you use and tell the browser to show a fallback font while the custom one loads so text appears at once."
    },
    {
      "h": "Use caching and a good host"
    },
    {
      "p": "Caching lets returning visitors reuse files instead of downloading them again. A content delivery network serves your files from a location close to each visitor. Both are often a setting away and can cut load times noticeably."
    },
    {
      "steps": [
        {
          "t": "Measure",
          "d": "Run Lighthouse on a throttled mobile connection."
        },
        {
          "t": "Images",
          "d": "Resize, compress and lazy-load them."
        },
        {
          "t": "Code",
          "d": "Remove unused scripts and defer the rest."
        },
        {
          "t": "Fonts",
          "d": "Use one or two families and show a fallback first."
        },
        {
          "t": "Cache",
          "d": "Cache assets and serve them from a CDN."
        }
      ]
    },
    {
      "h": "Keep it fast"
    },
    {
      "p": "Performance slips as sites grow. Set a simple budget, such as a maximum page weight, and check it whenever you add something new. Fast sites are usually the result of small, steady habits rather than one heroic effort."
    },
    {
      "ul": [
        "Measure on a mobile connection",
        "Optimise and lazy-load images",
        "Remove unused scripts",
        "Limit font families and weights",
        "Turn on caching and use a CDN"
      ]
    },
    {
      "tip": "Re-test after every redesign or new plugin. Speed is easiest to protect when you notice the slowdown the moment it happens."
    },
    {
      "p": "You do not need a perfect score. Aim for pages that feel instant to real people, and you will see the difference in how long they stay."
    }
  ]
});
