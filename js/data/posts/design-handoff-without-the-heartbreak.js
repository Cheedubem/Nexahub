/* ---------------------------------------------------------------------------
 * data/posts/design-handoff-without-the-heartbreak.js
 * Blog post. Category: web-development. Published: 2026-11-04. Block types: p, h, q, ul, steps, vs, swatches, stats, tip, table, checklist, timeline, proportion, contrast, example.
 * ------------------------------------------------------------------------- */
"use strict";

window.CONTENT.posts.push({
  "slug": "design-handoff-without-the-heartbreak",
  "img": "https://images.unsplash.com/photo-1760670399462-f5e479452c27?auto=format&fit=crop&w=1400&q=70",
  "credit": "Vishnu Kalanad",
  "cat": "web-development",
  "tag": "Design and code",
  "date": "2026-11-04",
  "title": "Design handoff without the heartbreak",
  "excerpt": "The gap between a design file and a finished site is where quality quietly disappears. A few habits close it.",
  "body": [
    {
      "p": "Every designer has seen it: a careful layout goes to development and comes back almost right. The spacing is a little off, the hover states are missing and the font weights have drifted. Nobody did anything wrong. The handoff simply lost information."
    },
    {
      "p": "The usual response is to blame the people involved, or to add another round of review. A better response is to look at the handoff itself and ask what a design file fails to say. Most of the answer is context: why a decision was made, what happens in the states nobody drew, and how things should behave when the screen changes size."
    },
    {
      "h": "Design in the same language the code speaks"
    },
    {
      "p": "Use a spacing scale, a type scale and a small set of colours with names. When the designer says 'space-4' and the developer writes 'space-4', there is nothing to translate and nothing to guess. Tokens turn visual choices into shared vocabulary, and they make later changes cheap: update one value and the whole product follows."
    },
    {
      "swatches": {
        "title": "Shared tokens: the same names in design and code",
        "items": [
          [
            "#c6ff3d",
            "color-accent",
            "actions"
          ],
          [
            "#14161a",
            "color-surface",
            "cards"
          ],
          [
            "#f2f0ea",
            "color-text",
            "body copy"
          ],
          [
            "#8e9096",
            "color-muted",
            "captions"
          ]
        ]
      }
    },
    {
      "h": "Show every state, not just the pretty one"
    },
    {
      "p": "Buttons have hover, focus, disabled and loading states. Forms have errors. Lists can be empty. Designing these states up front means they get built, instead of being invented at the last minute by whoever happens to be writing the code."
    },
    {
      "table": {
        "head": [
          "Element",
          "States to design",
          "Often forgotten"
        ],
        "rows": [
          [
            "Button",
            "Default, hover, focus, disabled, loading",
            "Focus and loading"
          ],
          [
            "Form field",
            "Empty, filled, error, success",
            "Error wording"
          ],
          [
            "List or table",
            "Full, empty, loading",
            "The empty version"
          ],
          [
            "Image",
            "Loaded, missing, slow",
            "Missing image"
          ]
        ]
      }
    },
    {
      "ul": [
        "Empty, loading and error versions of each screen",
        "Focus styles for keyboard users",
        "Behaviour at small and large screen sizes",
        "How motion should feel, not just where things end up",
        "What happens with very long and very short content"
      ]
    },
    {
      "q": "The best handoff is a conversation that starts before the first pixel is drawn."
    },
    {
      "h": "Design for the real content"
    },
    {
      "p": "Lorem ipsum never overflows a card. Real names, real prices and real translations do. Early in the process, drop in realistic content, including the awkward cases: a title that wraps to three lines, a missing image, a number with six digits. If the design survives them, the build will too."
    },
    {
      "h": "Build the system once"
    },
    {
      "p": "Instead of drawing every screen from scratch, define components: buttons, inputs, cards, navigation. Each one is designed once with all its states, then reused. Developers build it once as well. The result is fewer surprises, faster pages, and a product that feels coherent because it literally is built from the same parts."
    },
    {
      "steps": [
        {
          "t": "Tokens",
          "d": "Agree on spacing, type and colour names before drawing screens."
        },
        {
          "t": "Components",
          "d": "Design each part once with every state, then reuse it."
        },
        {
          "t": "Prototype",
          "d": "Show tricky motion working instead of describing it."
        },
        {
          "t": "Review",
          "d": "Check the live build in a browser together."
        }
      ]
    },
    {
      "p": "A useful habit is to keep a short definition of done that both sides agree on. It lists the things that are easy to forget: every state drawn, focus styles checked, small and large screens tested, and realistic content in place. When the list is short and shared, handoff stops being a hand-off at all and becomes the next step of the same job."
    },
    {
      "h": "Talk early, build together"
    },
    {
      "p": "When design and development share the same team, questions get answered in minutes instead of days. A developer can say 'that animation will be heavy on phones' while the idea is still cheap to change. A designer can see the real page in a browser and adjust spacing by eye instead of annotating a screenshot."
    },
    {
      "p": "That is why we keep both in one studio: the design you approve is the design that ships. If your current process involves long handoff documents and a lot of 'it should look like the mockup', the fix is rarely a better document. It is a shorter distance between the people making the decisions."
    },
    {
      "tip": "If a developer has to ask 'what should this do when…', the design file is missing a state. Treat every such question as a gap to draw next time."
    },
    {
      "ul": [
        "Agree on tokens before designing screens",
        "Prototype tricky interactions instead of describing them",
        "Review the build in a browser together, not through screenshots",
        "Keep a short checklist for done: states, focus, responsive, content"
      ]
    }
  ]
});
