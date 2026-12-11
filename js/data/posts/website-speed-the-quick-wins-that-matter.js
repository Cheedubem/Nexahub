/* ---------------------------------------------------------------------------
 * data/posts/website-speed-the-quick-wins-that-matter.js
 * Blog post. Category: web-development. Published: 2026-10-02. Layout: editorial. Block types: p, h, q, table, proportion, terms, fact, tip.
 * ------------------------------------------------------------------------- */
"use strict";

window.CONTENT.posts.push({
  "slug": "website-speed-the-quick-wins-that-matter",
  "img": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=70",
  "credit": "Luke Chesser",
  "cat": "web-development",
  "tag": "Web development",
  "date": "2026-10-02",
  "layout": "editorial",
  "title": "Website speed: the quick wins that matter",
  "excerpt": "Most speed advice is noise. A short list of unglamorous fixes does nearly all the work, and none of them needs a rebuild.",
  "body": [
    {
      "p": "Speed advice has become an industry of its own. There are scores, badges, dashboards and a steady supply of articles promising that one clever trick will make any site fly. Most of it distracts from the plain fact that slow pages are slow for a small number of boring reasons, and that those reasons were obvious long before the dashboards arrived."
    },
    {
      "p": "This is an opinionated view, drawn from the sort of audits web teams run all the time. We think a business owner should be able to improve their site's speed by asking four questions and making a handful of changes, without learning the vocabulary of performance engineering. If that sounds too modest, it is because modesty is what works."
    },
    {
      "h": "Speed is a promise, not a score"
    },
    {
      "p": "A speed score is a summary of a lab test on a particular device in a particular moment. It is useful, the way a thermometer is useful, but nobody ever bought a product because a thermometer read well. What visitors experience is simpler: how soon they see something, how soon they can tap something, and whether the page jumps around while they try."
    },
    {
      "p": "That experience is shaped heavily by who is visiting. A page that feels instant in Lagos on fibre can be miserable in a town where the signal drops to a weak 3G, or on a budget phone with limited memory. In much of Africa, mobile data is also a direct cost, so every wasted megabyte is money the visitor did not agree to spend."
    },
    {
      "q": "A fast site is a promise kept before the visitor has had time to doubt you."
    },
    {
      "p": "Seen this way, performance is not a technical extra for the end of a project. It is a form of respect, and it belongs in the brief with the same weight as the colour palette or the copy. Teams that treat it as a polish step usually discover that the expensive decisions were made weeks earlier."
    },
    {
      "h": "Where the weight actually sits"
    },
    {
      "p": "Before fixing anything, it helps to know what a typical heavy page is made of. The chart below is an illustrative example of how page weight is often distributed on an image-led business site. Your own site will differ, and a quick look in the browser's network panel will show you the real split in under a minute."
    },
    {
      "proportion": {
        "title": "Example: where the weight often sits on an image-led page",
        "items": [
          [
            "Images",
            62,
            "#c6ff3d"
          ],
          [
            "JavaScript",
            18,
            "#8e9096"
          ],
          [
            "Fonts",
            8,
            "#5b8def"
          ],
          [
            "CSS and HTML",
            5,
            "#d98cff"
          ],
          [
            "Everything else",
            7,
            "#444850"
          ]
        ]
      }
    },
    {
      "p": "The pattern is common enough to be a rule of thumb: images first, scripts second, everything else far behind. That is why advice about minifying a stylesheet by a few kilobytes, while a four megabyte photograph sits unoptimised above it, misses the point so badly."
    },
    {
      "p": "It also explains why quick wins exist at all. If one category carries most of the load, a small amount of effort in that category yields most of the improvement. The difficult part is not the work. It is resisting the urge to start with whatever is easiest to measure."
    },
    {
      "h": "The quick wins, ranked by honesty"
    },
    {
      "p": "We rank these by how often they matter and how little they cost, not by how impressive they sound in a meeting. The table lists the changes we would make first, roughly in order, and what each tends to cost in effort."
    },
    {
      "table": {
        "head": [
          "Fix",
          "Typical effect",
          "Effort",
          "Watch out for"
        ],
        "rows": [
          [
            "Resize and compress images",
            "Large; often the biggest single gain",
            "Low",
            "Quality loss if compressed too far"
          ],
          [
            "Use modern formats such as WebP or AVIF",
            "Moderate to large",
            "Low",
            "Provide a fallback for older browsers"
          ],
          [
            "Lazy-load images below the fold",
            "Moderate",
            "Low",
            "Never lazy-load the main image at the top"
          ],
          [
            "Reduce fonts to one family, two weights",
            "Moderate",
            "Low",
            "Keep a decent fallback font"
          ],
          [
            "Remove unused scripts and widgets",
            "Moderate to large",
            "Medium",
            "Check with the team that owns each one"
          ],
          [
            "Serve files from a CDN with caching",
            "Moderate",
            "Medium",
            "Cache rules must allow for updates"
          ],
          [
            "Defer non-essential JavaScript",
            "Moderate",
            "Medium",
            "Test forms and menus afterwards"
          ]
        ]
      }
    },
    {
      "p": "Notice what is missing. We have not listed rewriting the site in a new framework, buying a more expensive server plan or chasing a perfect score. Those can matter in specific cases, but they are rarely where a first round of gains lives."
    },
    {
      "h": "Three things people get wrong"
    },
    {
      "p": "The first is optimising for the home page only. Visitors arrive on whatever page search or a shared link sent them to, and a product page with unbounded photographs can be far heavier than the home page. Measure the three or four most visited pages, not just the one you show to colleagues."
    },
    {
      "p": "The second is treating third-party tools as free. An analytics tag, a chat widget, a cookie banner, a social feed and a booking embed each look small on their own. Together they can add more delay than every image on the page, and they are often installed by people who will never see the speed report."
    },
    {
      "p": "The third is trusting a test run on a laptop. Developer machines and office networks hide most real problems. A mid-range Android phone on throttled mobile data is a far better judge, and it costs nothing to borrow one for ten minutes."
    },
    {
      "terms": [
        {
          "t": "Largest Contentful Paint",
          "d": "How long the biggest visible element, usually the hero image or headline, takes to appear. Aim for around two and a half seconds or less."
        },
        {
          "t": "Interaction to Next Paint",
          "d": "How quickly the page responds after a tap or click. Heavy scripts are the usual cause when this is slow."
        },
        {
          "t": "Cumulative Layout Shift",
          "d": "How much the layout jumps while loading. Setting image dimensions is the simplest cure."
        }
      ]
    },
    {
      "p": "These three measures, often called Core Web Vitals, are useful because they map to things people feel. You do not need to memorise them. You need to know that when someone says the page is slow, the question is whether it appears slowly, responds slowly or moves around."
    },
    {
      "h": "The part nobody wants to own"
    },
    {
      "p": "Speed rarely fails in a single dramatic moment. It erodes. A marketer adds a tracking tag, a designer swaps in a larger hero photograph, a developer updates a library and the bundle grows by a few hundred kilobytes. Six months later the page is twice as heavy and nobody remembers agreeing to it."
    },
    {
      "p": "The only reliable defence is a budget that someone is responsible for. Pick limits you can check, such as a total page weight, a ceiling on the number of third-party scripts and a time to first useful content on a throttled phone. Write them down where the whole team can see them, and make a change that breaks a limit a conversation rather than a surprise."
    },
    {
      "p": "We would go further and say that whoever asks for a new widget should be the one to explain what it replaces. That is not hostility to marketing or design. It is the same logic as a household budget: you can spend on anything, but not on everything."
    },
    {
      "ul": [
        "Set a page weight limit for your main pages and write it down",
        "Name one person who approves any new script or embed",
        "Re-test on a phone after every redesign or plugin update",
        "Keep a short log of what changed and what it did to the numbers"
      ]
    },
    {
      "h": "A fair case for doing less"
    },
    {
      "p": "There is a stubborn belief that a fast site must be a plain site. We disagree. A site can carry beautiful photography and confident typography and still be quick, provided each element earns its place and arrives in a sensible order. The discipline is in choosing, not in giving things up."
    },
    {
      "p": "Ask of every image, script and font whether the visitor would notice if it were gone, and whether it helps them do what they came to do. If the answer to both is no, it is decoration with a price tag attached, and the price is paid by the person least able to afford it."
    },
    {
      "fact": {
        "n": "2.5 s",
        "l": "a sensible target for the main content to appear",
        "d": "This is the threshold commonly used for a good Largest Contentful Paint on mobile. Treat it as a goal to work towards, not a promise, because real-world connections vary widely."
      }
    },
    {
      "tip": "Test with your phone on mobile data, not Wi-Fi, and open the site in a private window so nothing is cached. If the order or contact button is usable in under three seconds there, you are in good shape."
    },
    {
      "h": "What to do on Monday"
    },
    {
      "p": "Open your most visited page on a phone and note when you can first read it and first press a button. Then open the browser's network panel, sort by size and look at the top five files. Nine times in ten, those five files contain the whole story."
    },
    {
      "p": "Fix them one at a time, measure again, and stop when the page feels right to a stranger holding a modest phone. Speed work has no finish line, which is exactly why a modest, repeatable routine beats an occasional heroic project."
    }
  ]
});
