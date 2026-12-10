/* ---------------------------------------------------------------------------
 * data/posts/designing-dark-interfaces-that-stay-readable.js
 * Blog post. Category: ui-ux. Published: 2026-10-21. Block types: p, h, q, ul, steps, vs, swatches, stats, tip, table, checklist, timeline, proportion, contrast, example.
 * ------------------------------------------------------------------------- */
"use strict";

window.CONTENT.posts.push({
  "slug": "designing-dark-interfaces-that-stay-readable",
  "img": "https://images.unsplash.com/photo-1774901128215-3549cc686921?auto=format&fit=crop&w=1400&q=70",
  "credit": "Bernd Dittrich",
  "cat": "ui-ux",
  "tag": "UI design",
  "date": "2026-10-21",
  "title": "Designing dark interfaces that stay readable",
  "excerpt": "Dark mode looks great in a screenshot and can be hard to read in real life. Contrast, depth and restraint make the difference.",
  "body": [
    {
      "p": "Dark interfaces feel modern and focused, which is why so many products use them. They are also easy to get wrong. Pure black with pure white text can feel harsh, and too many glowing accents can turn into noise. The good news is that a handful of principles will take you most of the way."
    },
    {
      "h": "Do not use pure black and pure white"
    },
    {
      "p": "A very dark grey background with slightly off-white text reduces glare and feels softer on the eyes. Pure white on pure black produces a vibrating effect, especially for people with astigmatism or when reading long passages. Keep strong contrast for body text, but let secondary text sit a few steps lower so there is a clear hierarchy."
    },
    {
      "vs": {
        "no": {
          "t": "Harsh",
          "items": [
            "Pure white text on pure black",
            "Heavy glow on every element",
            "Thin grey text on dark grey"
          ]
        },
        "yes": {
          "t": "Comfortable",
          "items": [
            "Off-white text on very dark grey",
            "One accent for key actions",
            "Lighter surfaces for raised layers"
          ]
        }
      }
    },
    {
      "stats": [
        {
          "n": "4.5:1",
          "l": "minimum contrast for body text"
        },
        {
          "n": "1–2",
          "l": "accent colours is plenty"
        },
        {
          "n": "5–6",
          "l": "greys cover most interfaces"
        }
      ]
    },
    {
      "h": "Create depth with lightness, not shadows"
    },
    {
      "p": "Shadows are hard to see on dark backgrounds. Instead, make surfaces slightly lighter as they come forward: the page is darkest, cards are a step lighter, and menus or modals lighter again. A thin, low-contrast border helps separate layers without adding weight."
    },
    {
      "ul": [
        "Aim for at least 4.5 to 1 contrast for body text",
        "Keep accent colours to one or two, and use them for actions and highlights",
        "Use borders and spacing to group content before reaching for colour",
        "Test on a phone outdoors, not just on your monitor"
      ]
    },
    {
      "q": "A single bright accent does more than five competing ones."
    },
    {
      "h": "Choose one accent and make it count"
    },
    {
      "p": "Dark backgrounds make colour glow. That is a strength if you use it deliberately: one bright accent for primary actions, selected states and key numbers. When every element tries to glow, nothing stands out. A good test is to squint at the page. The few brightest points should be the things you most want people to notice."
    },
    {
      "h": "Mind your greys"
    },
    {
      "p": "Neutral greys can look dull or muddy on dark screens. Tint them slightly toward your brand colour, and keep a consistent ladder of steps: background, raised surface, border, muted text, normal text. Five or six values are plenty, and having a fixed set means every new component slots in without a debate."
    },
    {
      "swatches": {
        "title": "A five-step grey ladder for dark interfaces",
        "items": [
          [
            "#0b0c0d",
            "Background",
            "page"
          ],
          [
            "#14161a",
            "Surface",
            "cards"
          ],
          [
            "#23262d",
            "Border",
            "dividers"
          ],
          [
            "#8e9096",
            "Muted text",
            "captions"
          ],
          [
            "#f2f0ea",
            "Text",
            "body copy"
          ]
        ]
      }
    },
    {
      "h": "Typography needs extra care"
    },
    {
      "p": "Light text on a dark background looks bolder than the reverse, so thin weights can appear spindly while heavy weights can feel clumsy. Slightly increase line height, avoid very light font weights for body copy, and give small text more letter spacing than you would on white."
    },
    {
      "contrast": {
        "title": "Contrast on a dark surface (WCAG AA needs 4.5:1 for body text)",
        "items": [
          {
            "bg": "#0b0c0d",
            "fg": "#f2f0ea",
            "label": "Off-white on near-black"
          },
          {
            "bg": "#0b0c0d",
            "fg": "#8e9096",
            "label": "Muted text"
          },
          {
            "bg": "#0b0c0d",
            "fg": "#4a4d54",
            "label": "Too dim for body text"
          }
        ]
      }
    },
    {
      "h": "Leave room to breathe"
    },
    {
      "p": "Dark layouts reward generous spacing. Space does the work that boxes and lines do on a light page, and it keeps dense content readable. When in doubt, remove a decoration instead of adding one."
    },
    {
      "h": "Do not forget the edge cases"
    },
    {
      "ul": [
        "Images with white backgrounds can glare; give them a frame or soften them",
        "Charts need colours that remain distinct on dark, and legible labels",
        "Focus rings must be clearly visible against the dark background",
        "Offer a light theme, or at least respect the system setting, for people who prefer it"
      ]
    },
    {
      "p": "A dark interface done well feels calm, premium and fast. Done badly, it feels like a poster you cannot read. The difference is rarely a clever trick. It is a set of small, consistent decisions about contrast, depth and restraint."
    }
  ]
});
