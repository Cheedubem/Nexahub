/* ---------------------------------------------------------------------------
 * data/posts/designing-dark-interfaces-that-stay-readable.js
 * Blog post. Category: ui-ux. Published: 2026-10-21. Layout: editorial. Block types: p, h, q, ul, table, proportion, contrast.
 * ------------------------------------------------------------------------- */
"use strict";

window.CONTENT.posts.push({
  "slug": "designing-dark-interfaces-that-stay-readable",
  "img": "https://images.unsplash.com/photo-1774901128215-3549cc686921?auto=format&fit=crop&w=1400&q=70",
  "credit": "Bernd Dittrich",
  "cat": "ui-ux",
  "tag": "UI design",
  "date": "2026-10-21",
  "layout": "editorial",
  "title": "Designing dark interfaces that stay readable",
  "excerpt": "Dark mode looks great in a screenshot and can be hard to read in real life. An argument for treating it as a second design, not an inverted one.",
  "body": [
    {
      "p": "Dark mode has become a checkbox on feature lists. A team adds a toggle, flips a few variables, ships it, and moves on. The result is an interface that looks dramatic in a launch screenshot and tires the eyes after ten minutes. My argument in this piece is simple: a dark interface is a separate design that deserves its own decisions, not the light one turned inside out."
    },
    {
      "p": "I am not against dark themes. For reading at night, for dashboards watched all day, for media, they are often the better choice. But they fail in predictable ways, and most of those failures come from treating darkness as a style rather than a condition. Light behaves differently on a dark surface, and so should every choice you make about it."
    },
    {
      "h": "Inversion is not design"
    },
    {
      "p": "The lazy route to a dark theme is mechanical inversion: swap white for black, black for white, and call it done. It fails because the relationships in a light design were tuned for dark text on a bright surface. Shadows, borders, tinted backgrounds and brand colours all assume a light page, and they behave strangely when flipped."
    },
    {
      "p": "Take shadows. On a light page, a card lifts off the surface because a soft shadow darkens the area beneath it. On a near-black page a shadow is invisible, so the depth you relied on disappears. Dark interfaces create elevation the other way round: surfaces that sit higher are slightly lighter. That is a different system, and it needs to be designed."
    },
    {
      "p": "Colour changes character too. A saturated brand blue that feels confident on white can vibrate against black, and a pale pastel that looked gentle becomes glaring. Designers often have to desaturate and lighten accent colours for dark surfaces, and that means keeping two versions of the palette on purpose."
    },
    {
      "contrast": {
        "title": "Contrast on a dark surface (WCAG AA asks for 4.5:1 for body text)",
        "items": [
          {
            "bg": "#121315",
            "fg": "#ebe9e4",
            "label": "Off-white on near-black, about 15:1"
          },
          {
            "bg": "#121315",
            "fg": "#9da0a6",
            "label": "Muted grey, about 7:1, fine for secondary text"
          },
          {
            "bg": "#121315",
            "fg": "#5a5d63",
            "label": "Dim grey, about 2.8:1, fails for any text"
          }
        ]
      }
    },
    {
      "h": "Why pure black and pure white both disappoint"
    },
    {
      "p": "The maximum contrast possible, white on black, is 21:1. It sounds ideal, and it is not. At that level the text seems to glow and bleed into the dark around it, an effect called halation, which is worse for people with astigmatism. Long passages become tiring because the eye has nothing to rest on."
    },
    {
      "p": "A near-black background with softly off-white text keeps contrast comfortably above the 4.5:1 minimum for body text and the 3:1 minimum for large text, while taking the edge off. Something like a charcoal at 12 to 15 percent lightness, with text a touch warmer than white, gives the same clarity with far less strain."
    },
    {
      "p": "The opposite error is just as common. In the name of subtlety, designers dim secondary text until it is barely there. Grey captions at 2.5:1 may look refined on a calibrated monitor, but on a phone in daylight they simply vanish. If you cannot read it outdoors, many of your users cannot read it at all."
    },
    {
      "q": "Dark mode does not forgive weak hierarchy. It exposes it."
    },
    {
      "h": "Depth comes from lightness, not shadow"
    },
    {
      "p": "Once shadows stop working, elevation has to come from somewhere else. The standard solution is a stepped scale of surface colours. The page sits at the darkest value, cards one step lighter, menus and dialogs lighter still. Each step is small, often only a few percent of lightness, and the eye reads it as layers."
    },
    {
      "p": "Borders help in the gaps. A one-pixel line in a colour slightly lighter than the surface separates panels without the heaviness of a hard outline. Use them sparingly, since a screen full of outlines looks like a wireframe. Space and surface tone should carry most of the structure."
    },
    {
      "p": "Resist the temptation to make everything glow. Neon accents, gradients and coloured shadows are easy to produce on a dark background and quickly become noise. Keep one accent for the thing you most want touched, reserve it for actions and key states, and let everything else stay quiet."
    },
    {
      "table": {
        "head": [
          "Layer",
          "Role",
          "Approximate lightness"
        ],
        "rows": [
          [
            "Page background",
            "The lowest surface",
            "About 7 to 10 percent"
          ],
          [
            "Cards and panels",
            "Grouped content",
            "About 12 to 15 percent"
          ],
          [
            "Menus and popovers",
            "Temporary layers",
            "About 17 to 20 percent"
          ],
          [
            "Dialogs",
            "Highest attention",
            "About 20 to 24 percent"
          ]
        ]
      }
    },
    {
      "h": "The details that quietly break"
    },
    {
      "p": "Images are the first casualty. A logo with a white box behind it, a screenshot with a bright border, a chart exported on white: each shines out of the dark page like a lamp. Supply transparent versions of logos, and give illustrations and charts their own dark variants, or soften bright images with a slight dimming."
    },
    {
      "p": "Typography needs a nudge as well. Light text on a dark ground appears bolder than the reverse, so the same font weight can look heavy. Many teams drop weight slightly, for example from 400 to 350 in a variable font, or increase line height a little. Test with your real typeface rather than assuming."
    },
    {
      "p": "Then there are states. Disabled controls, selected rows, focus rings and error messages all need checking. A focus outline must be visible against both the surface and the element, and error red often needs lightening to stay above 4.5:1. Colour alone should still not be the only signal, so pair it with an icon or text."
    },
    {
      "proportion": {
        "title": "A calm dark interface, by surface area",
        "items": [
          [
            "Dark neutral surfaces",
            70,
            "#121315"
          ],
          [
            "Mid-tone panels and borders",
            20,
            "#3a3d42"
          ],
          [
            "Accent, used only for action",
            10,
            "#c6ff3d"
          ]
        ]
      }
    },
    {
      "h": "Where dark earns its place, and where it does not"
    },
    {
      "p": "Dark themes shine in specific settings. Dashboards that sit open for hours, media players, creative tools and anything used in dim rooms benefit from a surface that emits less light. Battery savings on OLED phones are real but modest, so I would not use them as the main argument."
    },
    {
      "p": "They are weaker for dense reading. Long articles, documents and spreadsheets are usually more comfortable in dark text on a light ground, which is why most reading apps offer both and often a sepia third. If your product is mainly text, treat dark mode as an option for evening use rather than the default."
    },
    {
      "p": "There is also a question of brand. A colour identity built around a bright background can feel diluted in the dark, and some logos simply do not survive inversion. Raise this with the brand owner early. A dark logo lockup is a small piece of work if requested at the start, and an awkward argument if requested at launch."
    },
    {
      "p": "Ask, too, who your users are. A field-service app used in vehicles at night has different needs from an accounting tool used in a bright office. Look at when and where your product is opened before deciding how much effort the second theme deserves, and let that evidence set the priority."
    },
    {
      "h": "Offer the choice and respect the system"
    },
    {
      "p": "The best implementation respects the person's operating system setting by default, using the prefers-color-scheme media query, and lets them override it with a visible toggle. Remember the choice. Nothing is more irritating than an app that switches to a blinding white screen at midnight because it forgot."
    },
    {
      "p": "Avoid making dark the only option unless the product truly demands it. Some people with low vision, and many people in bright sun, read light themes more easily. Others have the reverse need. Giving a choice costs more design time, but it is a form of respect and often an accessibility win."
    },
    {
      "p": "Finally, test in real conditions. Look at the interface on a cheap phone at low brightness, in a dim room and outdoors. Dark themes depend heavily on display quality, and the OLED panel on a design studio's phone is kinder than the budget screen most customers carry. Contrast that works there will work almost anywhere."
    },
    {
      "ul": [
        "Use near-black and off-white, never pure extremes",
        "Keep body text at 4.5:1 or better, and check secondary text",
        "Build elevation from lighter surfaces, not shadows",
        "Lighten and desaturate accent colours for dark surfaces",
        "Prepare dark versions of logos, charts and images",
        "Follow the system setting and remember the override"
      ]
    },
    {
      "p": "Your next step is a thirty-minute audit. Open your product in dark mode, take a screenshot, and run every text colour through a contrast checker. Fix anything under 4.5:1, replace the pure black if you used it, and look at your three brightest images. That alone will take most interfaces from merely dark to properly readable."
    }
  ]
});
