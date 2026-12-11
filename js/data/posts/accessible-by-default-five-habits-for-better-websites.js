/* ---------------------------------------------------------------------------
 * data/posts/accessible-by-default-five-habits-for-better-websites.js
 * Blog post. Category: web-development. Published: 2026-12-02. Layout: poster. Block types: p, h, vs, contrast, cards, checklist, rewrite, myths.
 * ------------------------------------------------------------------------- */
"use strict";

window.CONTENT.posts.push({
  "slug": "accessible-by-default-five-habits-for-better-websites",
  "img": "https://images.unsplash.com/photo-1760435992373-b3e20f308bba?auto=format&fit=crop&w=1400&q=70",
  "credit": "Anton Ryazanov",
  "cat": "web-development",
  "tag": "Web development",
  "date": "2026-12-02",
  "layout": "poster",
  "title": "Accessible by default: five habits for better websites",
  "excerpt": "Accessibility is not a final audit. It is five habits that make a site better for everyone, and they cost almost nothing when you start early.",
  "body": [
    {
      "p": "Accessibility has a reputation problem. It sounds like a legal chore, a late-stage audit, a list of rules written for someone else. In practice it is a set of habits, and the people who benefit are not a small group at the edge. They include anyone with a cracked screen, a bright afternoon, a slow connection, a broken wrist or a baby in one arm."
    },
    {
      "p": "Here are five habits we ask every team to adopt from the first day of a project. None needs special software. All of them make a site easier to build, easier to test and easier to keep working a year from now."
    },
    {
      "h": "1. Use the right element for the job"
    },
    {
      "p": "A button is a button. A link is a link. A heading is a heading. Browsers already know how to make these accessible, and every time you rebuild one from a generic container you throw away free behaviour and have to recreate it by hand."
    },
    {
      "p": "A real button can be reached with the Tab key, pressed with Enter or Space and announced by a screen reader as a button. A styled div does none of that until a developer adds roles, key handlers and focus rules, and they will almost always miss one."
    },
    {
      "vs": {
        "no": {
          "t": "Rebuilt from scratch",
          "items": [
            "A div with a click handler",
            "Invisible to the keyboard",
            "No role, so a screen reader says nothing useful",
            "More code, more bugs"
          ]
        },
        "yes": {
          "t": "Native and ready",
          "items": [
            "A real button or link element",
            "Focus, Enter and Space work for free",
            "Announced correctly everywhere",
            "Less code to write and maintain"
          ]
        }
      }
    },
    {
      "p": "The same goes for structure. Use one main heading per page and descend in order. Use lists for lists and tables for tabular data. Landmarks such as header, nav, main and footer let people skip straight to what they want, much as a sighted visitor scans the layout."
    },
    {
      "h": "2. Make contrast and size non-negotiable"
    },
    {
      "p": "If text is hard to read, nothing else matters. The common guideline asks for a contrast ratio of at least 4.5 to 1 for body text and 3 to 1 for large text. That sounds technical, but it comes down to a simple rule: if you have to squint, so will your visitors."
    },
    {
      "p": "Light grey text on white is the classic offender, and it is usually chosen because it looks refined on a designer's calibrated monitor. Take the same page outside, in the sun, on a phone at half brightness, and it vanishes."
    },
    {
      "contrast": {
        "title": "Same text, different pairings",
        "items": [
          {
            "bg": "#ffffff",
            "fg": "#14161a",
            "label": "Near-black on white: comfortable"
          },
          {
            "bg": "#ffffff",
            "fg": "#9a9ca3",
            "label": "Light grey on white: fails for body text"
          },
          {
            "bg": "#14161a",
            "fg": "#f2f0ea",
            "label": "Off-white on dark: comfortable"
          },
          {
            "bg": "#14161a",
            "fg": "#5d6068",
            "label": "Mid grey on dark: fails for body text"
          }
        ]
      }
    },
    {
      "p": "Size matters as much as colour. Set body text at 16 pixels or larger, allow users to scale it, and make sure the layout survives being zoomed to 200 percent. Tap targets should be at least around 44 pixels square, so that a thumb can hit them without a second attempt."
    },
    {
      "h": "3. Never let colour carry the message alone"
    },
    {
      "p": "Roughly one in twelve men and one in two hundred women have some form of colour vision difference. Even for everyone else, colour behaves differently on a dim screen or a printout. A form that marks errors only by turning a border red is easy to miss for many people."
    },
    {
      "p": "The fix is cheap: pair colour with something else. An icon, a label, an underline or a plain sentence will do. Links inside paragraphs should be underlined or otherwise clearly different from the surrounding text, not only a slightly different shade."
    },
    {
      "cards": [
        {
          "t": "Errors",
          "d": "Add a message such as 'Enter a valid phone number' next to the field, not just a red outline.",
          "tag": "Forms"
        },
        {
          "t": "Status",
          "d": "Write 'Paid' or 'Pending' next to the dot, instead of relying on green and amber.",
          "tag": "Dashboards"
        },
        {
          "t": "Charts",
          "d": "Use labels and patterns directly on the data so a legend is not the only guide.",
          "tag": "Data"
        },
        {
          "t": "Links",
          "d": "Keep the underline in body text and make hover and focus states more than a colour shift.",
          "tag": "Content"
        }
      ]
    },
    {
      "h": "4. Respect the keyboard and show focus"
    },
    {
      "p": "Many people never touch a mouse: those with motor impairments, screen reader users, people who use switch devices and developers who simply prefer the keyboard. If every control cannot be reached and used with Tab, Shift+Tab, Enter, Space and Escape, the site is closed to them."
    },
    {
      "p": "The most common failure is removing the focus outline because it looks untidy. Do that and a keyboard user has no idea where they are. Do not remove it. Restyle it so that it is clearly visible and fits the design, with a thick, high-contrast ring that never disappears."
    },
    {
      "p": "Order matters too. Focus should move in the order the page reads, menus and dialogs should trap focus while open and return it to the trigger when they close, and a visible link at the top should let people skip repeated navigation to reach the main content."
    },
    {
      "checklist": {
        "title": "Test it in five minutes",
        "items": [
          "Put the mouse away and press Tab from the top of the page",
          "Check that you can always see where focus is",
          "Open and close every menu and dialog with the keyboard",
          "Submit the main form without touching the mouse",
          "Zoom to 200 percent and confirm nothing is cut off"
        ]
      }
    },
    {
      "h": "5. Write for people, label for machines"
    },
    {
      "p": "Accessible content starts with plain, honest wording. Short sentences, familiar words and clear headings help everyone, and especially those reading in a second language or on a small screen. Avoid link text such as 'click here', which means nothing when read out of context in a list of links."
    },
    {
      "p": "Images need text alternatives that describe their purpose. A product photograph needs a description of the product. A decorative flourish needs an empty alt attribute so screen readers skip it. A chart needs a short summary of what it shows, not a transcription of every point."
    },
    {
      "p": "Forms need real labels attached to their fields, not placeholder text that vanishes as you type. Videos need captions, which also help anyone watching on a train with the sound off."
    },
    {
      "rewrite": [
        {
          "before": "Click here to read more",
          "after": "Read our pricing guide",
          "why": "Link text should make sense on its own."
        },
        {
          "before": "image1234.jpg",
          "after": "A baker dusting flour over a tray of small chops",
          "why": "Alt text describes the content or purpose, not the file."
        },
        {
          "before": "Name (placeholder only)",
          "after": "A visible label above the field, with an optional hint",
          "why": "Placeholders disappear and are often too faint to read."
        }
      ]
    },
    {
      "myths": [
        {
          "myth": "Accessibility is only for a few users.",
          "truth": "Temporary and situational limits affect nearly everyone at some point, and good habits benefit all of them."
        },
        {
          "myth": "It makes sites ugly.",
          "truth": "Good contrast, spacing and clear structure are the foundation of most well-regarded designs."
        },
        {
          "myth": "An automated scanner can certify a site.",
          "truth": "Tools catch only part of the problems. Manual keyboard and screen reader checks are still needed."
        }
      ]
    },
    {
      "h": "Start small, keep going"
    },
    {
      "p": "You do not need to fix an entire site in a day. Pick one habit this week, such as keyboard focus or link wording, and apply it to every new page. Add the five-minute keyboard test to your release routine and review a screen reader pass on the main journey once in a while."
    },
    {
      "p": "Accessibility is a practice rather than a certificate. Teams that adopt it early find it is mostly about taking care, and a site made with care is usually faster, clearer and easier to maintain."
    }
  ]
});
