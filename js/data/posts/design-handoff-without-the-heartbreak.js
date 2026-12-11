/* ---------------------------------------------------------------------------
 * data/posts/design-handoff-without-the-heartbreak.js
 * Blog post. Category: web-development. Published: 2026-11-04. Block types: p, h, q, stats, timeline, checklist, swatches, table, example, rewrite, vs, tip.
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
      "p": "Every designer has seen it: a careful layout goes to development and comes back almost right. The spacing is a little off, the hover states are missing and the font weights have drifted. Nobody did anything wrong. The handoff simply lost information, and the person at the other end filled each gap with a reasonable guess that happened not to match the intent."
    },
    {
      "p": "The usual response is to blame the people involved, or to add another round of review. A better response is to look at the handoff itself and ask what a design file fails to say. Most of the answer is context: why a decision was made, what happens in the states nobody drew, and how things should behave when the screen changes size. This article follows one ordinary project through the way it goes wrong, and then the way it goes right."
    },
    {
      "h": "How it goes wrong"
    },
    {
      "p": "Picture a small studio designing a booking page. The designer works for two weeks and exports a beautiful set of screens, each drawn at one desktop width with ideal content. The files are sent by link with a message: all done, let me know if anything is unclear. The developer opens them on Monday, starts on Tuesday and has questions by Wednesday, but the designer is already on the next project."
    },
    {
      "p": "So the developer guesses. The button has no hover state, so one is invented. The form has no error design, so the browser default appears. The heading wraps differently once a real client name goes in. By the time the designer sees the build, three weeks have passed, and the feedback list has forty items, each of which feels like a small insult to the other person. The work was not bad. The information was missing."
    },
    {
      "stats": [
        {
          "n": "1",
          "l": "screen width drawn, usually desktop"
        },
        {
          "n": "0",
          "l": "hover, focus or error states designed"
        },
        {
          "n": "40",
          "l": "feedback items when review happens only at the end"
        }
      ]
    },
    {
      "p": "The numbers above describe the example project, not a survey. They are there to show how the pattern feels: small gaps multiply into a long list, and a long list at the end is expensive to fix."
    },
    {
      "h": "How it goes right: a handoff timeline"
    },
    {
      "p": "The version that works is not a single moment. It is a sequence with the developer involved from the start, so the file you hand over is the last of many small exchanges and nothing in it is a surprise."
    },
    {
      "timeline": [
        {
          "t": "Before design",
          "d": "Designer and developer agree the tokens: spacing, type scale, colour names and breakpoints."
        },
        {
          "t": "Early sketches",
          "d": "The developer flags anything expensive on phones, such as heavy animation or complex tables."
        },
        {
          "t": "Component pass",
          "d": "Buttons, inputs and cards are drawn once with every state, then reviewed together."
        },
        {
          "t": "Screens",
          "d": "Key screens are laid out at phone, tablet and desktop width with realistic content."
        },
        {
          "t": "Handoff meeting",
          "d": "A thirty-minute walkthrough of the file, with notes on motion and edge cases."
        },
        {
          "t": "Build review",
          "d": "Both sides check the live build in a browser, not screenshots, at least twice before launch."
        }
      ]
    },
    {
      "h": "What a developer needs in the file"
    },
    {
      "p": "A design file should answer questions before they are asked. The list below is the minimum we expect to find in a file before we call it ready, and it is the list a developer would write if they could."
    },
    {
      "checklist": {
        "title": "The developer's checklist",
        "items": [
          "Tokens named and documented: colours, spacing, type sizes, radii, shadows",
          "Every state drawn: hover, focus, active, disabled, loading, error, empty",
          "Assets exported in the right formats: SVG for icons and logos, WebP or JPEG for photographs",
          "Specs for layout: maximum content width, column count, gutters and breakpoints",
          "Font files, weights and licence details, with fallback fonts named",
          "Realistic content, including a long title and a missing image",
          "Motion described with duration, easing and what triggers it",
          "Accessibility notes: focus order, text contrast and the meaning of each icon"
        ]
      }
    },
    {
      "p": "Tokens deserve a closer look because they do the most work for the least effort. Use a spacing scale, a type scale and a small set of colours with names. When the designer says space-4 and the developer writes space-4, there is nothing to translate. Tokens turn visual choices into shared vocabulary, and they make later changes cheap: update one value and the whole product follows."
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
      "p": "Buttons have hover, focus, disabled and loading states. Forms have errors. Lists can be empty. Designing these states up front means they get built deliberately, instead of being invented at the last minute by whoever happens to be writing the code. On mobile there is no hover at all, so the pressed and focus states carry the feedback instead."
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
            "Default, hover, focus, active, disabled, loading",
            "Focus and loading"
          ],
          [
            "Form field",
            "Empty, filled, focus, error, success",
            "Error wording"
          ],
          [
            "List or table",
            "Full, empty, loading, error",
            "The empty version"
          ],
          [
            "Image",
            "Loaded, missing, slow",
            "Missing image"
          ],
          [
            "Navigation",
            "Closed, open, current page",
            "Current page marker"
          ]
        ]
      }
    },
    {
      "q": "The best handoff is a conversation that starts before the first pixel is drawn."
    },
    {
      "h": "Annotations: vague and clear"
    },
    {
      "p": "Notes on a design are only useful if they can be built exactly as written. A vague note moves the decision to the developer and hides the fact that a decision exists. A clear note states the value, the condition and the reason. The examples below are the kind of rewrites we make on almost every review."
    },
    {
      "example": {
        "title": "Annotating a card: vague and clear",
        "items": [
          {
            "label": "Vague",
            "text": "Make it feel smooth.",
            "good": false
          },
          {
            "label": "Vague",
            "text": "Add some space here and keep it responsive.",
            "good": false
          },
          {
            "label": "Vague",
            "text": "Same as the other button but different.",
            "good": false
          },
          {
            "label": "Clear",
            "text": "Card lifts by 4 pixels and the shadow deepens over 200 milliseconds with an ease-out curve. No movement on touch devices.",
            "good": true
          },
          {
            "label": "Clear",
            "text": "Space-6 between the title and the price. Below 600 pixels, stack the price under the title and use space-4.",
            "good": true
          },
          {
            "label": "Clear",
            "text": "Secondary button: transparent fill, 1 pixel border in color-muted, same height and radius as the primary. Hover fills with color-surface.",
            "good": true
          }
        ]
      }
    },
    {
      "p": "Notice that none of the clear notes are long. They name tokens instead of describing colours, they give numbers instead of adjectives, and they say what happens on small screens. That is the difference between a note that is read once and a note that is argued about for a week."
    },
    {
      "rewrite": [
        {
          "before": "Image should fit nicely.",
          "after": "Image is 16 by 9, cropped from the centre, with a neutral grey block shown while it loads.",
          "why": "It states the ratio, the crop and the loading behaviour."
        },
        {
          "before": "Bold heading.",
          "after": "Heading uses type-5, weight 700, line height 1.2, maximum two lines before truncating.",
          "why": "It uses the shared scale and says what happens with long titles."
        },
        {
          "before": "Show an error if it fails.",
          "after": "On a failed submit, keep the entered values and show: Something went wrong. Please try again or call us.",
          "why": "The error has wording and the user keeps their work."
        }
      ]
    },
    {
      "h": "Naming files and assets"
    },
    {
      "p": "Naming is dull and it matters. A folder of files called final, final2 and final-real forces everyone to ask which one counts. A consistent scheme lets a developer find, import and reference assets without a message to anyone, and it makes the site easier to maintain years later."
    },
    {
      "table": {
        "head": [
          "Item",
          "Naming pattern",
          "Example"
        ],
        "rows": [
          [
            "Icons",
            "icon-name-size.svg",
            "icon-whatsapp-24.svg"
          ],
          [
            "Photographs",
            "section-subject-width.webp",
            "hero-salon-1600.webp"
          ],
          [
            "Logos",
            "logo-variant-colour.svg",
            "logo-wordmark-light.svg"
          ],
          [
            "Components",
            "kebab-case, matches the code",
            "booking-card"
          ],
          [
            "Tokens",
            "category-role-step",
            "space-4, color-accent"
          ],
          [
            "Design versions",
            "page-v01, page-v02",
            "booking-page-v03"
          ]
        ]
      }
    },
    {
      "p": "Two small rules cover most of this. Use lowercase letters and hyphens, never spaces, and keep the names in the design file identical to the names in the code. When a layer in the file is called booking-card and the component in the repository is called booking-card, review conversations become short."
    },
    {
      "h": "Talking early, building together"
    },
    {
      "p": "A handoff document cannot hold every answer, so the channel matters as much as the file. Agree where questions go, who answers and how quickly. A shared thread beats private messages, because the answer to one question often settles three others, and it leaves a record for the next person who touches the project."
    },
    {
      "p": "When design and development share the same team, questions get answered in minutes instead of days. A developer can say that animation will be heavy on phones while the idea is still cheap to change. A designer can see the real page in a browser and adjust spacing by eye instead of annotating a screenshot. On slower connections and mid-range devices, which most Nigerian visitors use, that early conversation is often what keeps a page fast."
    },
    {
      "vs": {
        "no": {
          "t": "Handoff as a document",
          "items": [
            "Files sent once, at the end",
            "Questions answered in days",
            "Review through screenshots",
            "Fixes arrive as a long list"
          ]
        },
        "yes": {
          "t": "Handoff as a conversation",
          "items": [
            "Tokens and components agreed first",
            "Questions answered in a shared thread",
            "Review of the live build in a browser",
            "Fixes arrive in small, early batches"
          ]
        }
      }
    },
    {
      "p": "A useful habit is a short definition of done that both sides agree on. It lists the things that are easy to forget: every state drawn, focus styles checked, small and large screens tested, and realistic content in place. When the list is short and shared, handoff stops being a hand-off at all and becomes the next step of the same job."
    },
    {
      "tip": "If a developer has to ask what should this do when, the design file is missing a state. Treat every such question as a gap to draw next time."
    },
    {
      "p": "That is why we keep design and development in one studio: the design you approve is the design that ships. If your current process involves long handoff documents and a lot of it should look like the mockup, the fix is rarely a better document. It is a shorter distance between the people making the decisions."
    }
  ]
});
