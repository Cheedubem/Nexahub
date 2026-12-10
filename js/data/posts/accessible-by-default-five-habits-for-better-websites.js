/* ---------------------------------------------------------------------------
 * data/posts/accessible-by-default-five-habits-for-better-websites.js
 * Blog post. Category: web-development. Published: 2026-12-02. Block types: p, h, q, ul, steps, vs, swatches, stats, tip, table, checklist, timeline, proportion, contrast, example.
 * ------------------------------------------------------------------------- */
"use strict";

window.CONTENT.posts.push({
  "slug": "accessible-by-default-five-habits-for-better-websites",
  "img": "https://images.unsplash.com/photo-1760435992373-b3e20f308bba?auto=format&fit=crop&w=1400&q=70",
  "credit": "Anton Ryazanov",
  "cat": "web-development",
  "tag": "Web development",
  "date": "2026-12-02",
  "title": "Accessible by default: five habits for better websites",
  "excerpt": "Accessibility is not a final checklist. It is a set of habits that make a site better for everyone, and they cost almost nothing when you start early.",
  "body": [
    {
      "p": "When people hear 'accessibility' they often imagine a complicated audit at the end of a project. In reality, most of it comes from a few habits applied from the start. A site that works for people using a keyboard, a screen reader or a small phone in bright sunlight is simply a better site for everyone."
    },
    {
      "h": "1. Use the right element for the job"
    },
    {
      "p": "A button should be a button, a link should be a link, and a heading should be a heading. Native elements come with keyboard support, focus handling and meaning for assistive technology built in. Replacing them with generic containers means rebuilding all of that by hand, and usually missing something."
    },
    {
      "vs": {
        "no": {
          "t": "Generic container",
          "items": [
            "A div styled to look like a button",
            "No keyboard support by default",
            "Screen readers cannot tell what it is"
          ]
        },
        "yes": {
          "t": "Native element",
          "items": [
            "A real button element",
            "Enter and Space work automatically",
            "Announced correctly to assistive tech"
          ]
        }
      }
    },
    {
      "h": "2. Keep contrast and size comfortable"
    },
    {
      "p": "Text needs enough contrast against its background to be readable, especially for small sizes and for people with low vision. As a rule of thumb, aim for a ratio of at least 4.5 to 1 for body text. Keep body copy at a comfortable size, avoid light grey on white, and do not rely on colour alone to show state or meaning."
    },
    {
      "contrast": {
        "title": "Pass or fail: how the same text looks on different backgrounds",
        "items": [
          {
            "bg": "#ffffff",
            "fg": "#14161a",
            "label": "Dark on white"
          },
          {
            "bg": "#ffffff",
            "fg": "#9a9ca3",
            "label": "Light grey on white"
          },
          {
            "bg": "#c6ff3d",
            "fg": "#14161a",
            "label": "Dark on lime"
          }
        ]
      }
    },
    {
      "q": "If something is hard to use for one person, it is usually slightly harder for everyone."
    },
    {
      "h": "3. Make everything reachable by keyboard"
    },
    {
      "p": "Try your own site without a mouse. Can you reach every link, open every menu and submit every form using only the Tab, Enter, Space and arrow keys? Is there always a clearly visible focus indicator showing where you are? Fix the order and the outline, and you have fixed a large part of accessibility."
    },
    {
      "stats": [
        {
          "n": "4.5:1",
          "l": "contrast for body text"
        },
        {
          "n": "200%",
          "l": "zoom your layout should survive"
        },
        {
          "n": "Tab",
          "l": "is all a keyboard user needs to reach every control"
        }
      ]
    },
    {
      "ul": [
        "Add a skip link so keyboard users can jump past the navigation",
        "Make sure menus and dialogs can be closed with Escape",
        "Return focus to a sensible place after a dialog closes",
        "Never remove the focus outline without replacing it with something better"
      ]
    },
    {
      "h": "4. Describe what is not text"
    },
    {
      "p": "Images that carry meaning need a short, useful description. Decorative images should be hidden from assistive technology so they do not add noise. Icons that act as buttons need a label. Videos benefit from captions, and audio from a transcript. Write descriptions the way you would explain the image to a friend over the phone."
    },
    {
      "h": "5. Respect how people choose to browse"
    },
    {
      "p": "Some people reduce motion because animation makes them dizzy, some zoom the page to 200 percent, and some change the default font size. A good site adapts. Honour the reduced-motion setting, use relative units so text can scale, and test that layouts do not break when zoomed."
    },
    {
      "h": "Fold it into the process"
    },
    {
      "p": "The cheapest accessibility fix is the one made during design. Check contrast when choosing colours, design visible focus states, and use real headings in the content structure. During development, test with a keyboard as part of every feature, and run an automated checker to catch the easy issues."
    },
    {
      "checklist": {
        "title": "A five-minute keyboard test",
        "items": [
          "Tab reaches every link and button",
          "Focus is always clearly visible",
          "Menus and dialogs close with Escape",
          "Forms can be completed without a mouse",
          "The page still works at 200 percent zoom"
        ]
      }
    },
    {
      "p": "Automated tools only find a portion of problems, so pair them with a quick manual pass: keyboard only, then a screen reader on the main flow, then a zoomed-in view. An hour of this on each release catches most of what matters."
    },
    {
      "ul": [
        "Native elements first",
        "Comfortable contrast and type size",
        "Full keyboard access with visible focus",
        "Meaningful text alternatives",
        "Support for reduced motion and zoom"
      ]
    },
    {
      "p": "None of these habits are exotic. Together they make a site more robust, easier to maintain and open to more customers. It is one of the rare areas where doing the right thing and doing the practical thing are the same."
    }
  ]
});
