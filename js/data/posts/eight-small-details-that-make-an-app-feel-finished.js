/* ---------------------------------------------------------------------------
 * data/posts/eight-small-details-that-make-an-app-feel-finished.js
 * Blog post. Category: ui-ux. Published: 2026-11-22. Block types: p, h, cards, vs, example, table, steps, checklist, ul, fact, pull.
 * ------------------------------------------------------------------------- */
"use strict";

window.CONTENT.posts.push({
  "slug": "eight-small-details-that-make-an-app-feel-finished",
  "img": "https://images.unsplash.com/photo-1600132806608-231446b2e7af?auto=format&fit=crop&w=1400&q=70",
  "credit": "Compagnons",
  "cat": "ui-ux",
  "tag": "UI/UX",
  "date": "2026-11-22",
  "title": "Eight small details that make an app feel finished",
  "excerpt": "None of these take long. Together they are the difference between a prototype and a product people trust.",
  "body": [
    {
      "p": "Users rarely praise the details. They just feel that something is solid. An app that handles a slow connection politely, remembers what you typed and answers every tap feels finished, even if it has fewer features than a competitor. An app that freezes silently, loses a draft or shows a blank screen feels like a prototype, however good the visual design is."
    },
    {
      "p": "This post covers eight headline details in depth, followed by a set of quick wins in the same five groups: feedback, forgiving design, touch and mobile, performance feel and trust. None of them need a redesign. Most can be added in a day or two, and several can be done this week. They matter a great deal in Nigeria, where people use apps on mid-range phones, switch between networks and lose connection in lifts and on the road."
    },
    {
      "cards": [
        {
          "t": "Loading states",
          "d": "Show a skeleton or spinner so nothing ever looks frozen.",
          "tag": "Performance"
        },
        {
          "t": "Empty states",
          "d": "Explain what will appear here and offer the first step.",
          "tag": "Feedback"
        },
        {
          "t": "Helpful errors",
          "d": "Say what went wrong and how to recover, in plain words.",
          "tag": "Forgiving"
        },
        {
          "t": "Pressed states",
          "d": "Buttons respond instantly when tapped, even before the result.",
          "tag": "Feedback"
        },
        {
          "t": "Thumb-friendly targets",
          "d": "Keep tap areas at least 44px and away from screen edges.",
          "tag": "Touch"
        },
        {
          "t": "Remembered choices",
          "d": "Keep filters, drafts and form entries when someone comes back.",
          "tag": "Forgiving"
        },
        {
          "t": "Confirmation",
          "d": "After every important action, show that it worked.",
          "tag": "Feedback"
        },
        {
          "t": "Offline kindness",
          "d": "When the network drops, say so and keep what the person typed.",
          "tag": "Trust"
        }
      ]
    },
    {
      "h": "1. Feedback: the app should answer every action"
    },
    {
      "p": "Every tap is a small question: did you hear me? Silence is the worst possible answer, because people respond to it by tapping again, which causes double submissions, duplicate orders and a general sense that the app cannot be trusted. Feedback is any visible or tactile reply, and it should arrive fast enough that the person never wonders."
    },
    {
      "p": "Pressed states are the first layer. A button should change within a fraction of a second of being touched, through a darker shade, a slight scale or a ripple. This happens before any network request begins, so it costs nothing. Disable or show a spinner inside the button once the request starts, which prevents the second tap."
    },
    {
      "p": "Confirmation is the second layer. After saving, sending or paying, show what happened, using the same specific detail you would give in conversation: the amount, the recipient, the time. Match the weight to the action. A small toast works for a saved preference, while a payment deserves its own screen with a reference number."
    },
    {
      "p": "Empty states are the third layer, and the most neglected. A new account is empty by definition, so the first screen many people see has nothing on it. Use it to explain what will appear and give one button that starts the job, such as Add your first product. An empty list with no words looks broken."
    },
    {
      "vs": {
        "no": {
          "t": "Silent interface",
          "items": [
            "Button looks the same when tapped",
            "Nothing says the request is running",
            "Success is a page that quietly reloads",
            "New accounts land on a blank list"
          ]
        },
        "yes": {
          "t": "Responsive interface",
          "items": [
            "Button changes on touch and locks while working",
            "A spinner or progress line shows the request is live",
            "A message names what was saved or sent",
            "New accounts land on a guided first step"
          ]
        }
      }
    },
    {
      "ul": [
        "Add a visible keyboard focus ring, which helps everyone using a keyboard or switch device.",
        "Use gentle haptic feedback on key actions where the platform supports it, and keep it rare.",
        "Keep toast messages on screen long enough to read, and let people dismiss them.",
        "Update counters and badges immediately after an action, not on the next refresh."
      ]
    },
    {
      "h": "2. Forgiving design: assume people will make mistakes"
    },
    {
      "p": "People mistype, tap the wrong thing, close tabs by accident and change their minds. A forgiving app expects all of this and makes recovery cheap. The principle is simple: never make someone redo work because of a slip that the software could have prevented or undone."
    },
    {
      "p": "Helpful errors are the visible half of that principle. Say what happened in plain words, say how to fix it, and keep the data the person already entered. Place the message next to the field it concerns, not only in a banner at the top, and never rely on colour alone to show a problem. Validate when a field is finished, not on every keystroke, since a red warning while someone is still typing the first digit feels rude."
    },
    {
      "p": "Remembered choices are the invisible half. Keep drafts of long forms, remember filters and sort orders, and restore the person's place in a list when they come back from a detail screen. Save drafts automatically, store the last chosen delivery address, and let the browser autofill what it can by using correct autocomplete attributes on form fields."
    },
    {
      "example": {
        "title": "Forgiveness in practice",
        "items": [
          {
            "label": "Undo beats confirmation",
            "text": "After deleting an item, show a short Undo option instead of a confirmation dialog that people click through without reading. Reserve dialogs for actions that truly cannot be reversed.",
            "good": true
          },
          {
            "label": "Wiping the form on error",
            "text": "Returning someone to an empty form after a failed submission turns one mistake into ten minutes of retyping.",
            "good": false
          },
          {
            "label": "Right keyboard for the field",
            "text": "Phone fields open the number pad, email fields show the @ key. It is one attribute, and it removes a whole class of typing errors.",
            "good": true
          },
          {
            "label": "A vague warning after the fact",
            "text": "Telling people that a password needs symbols only after they submit makes them guess. State the rules before they type.",
            "good": false
          }
        ]
      }
    },
    {
      "ul": [
        "Trim stray spaces and accept phone numbers typed as 0803 or +234803 without complaint.",
        "Keep the primary action away from destructive ones so a slip does not cost anything.",
        "Warn before leaving a screen with unsaved changes, and only then.",
        "Let people see their password while typing, particularly on a small keyboard."
      ]
    },
    {
      "h": "3. Touch and mobile: design for thumbs, not cursors"
    },
    {
      "p": "Most of your users hold the phone in one hand and reach with a thumb. A thumb is wide, imprecise and tires near the top corners of the screen. Targets that look comfortable under a mouse pointer on a desktop mockup become frustrating once they are made of skin."
    },
    {
      "p": "The most-quoted guideline is 44 by 44 points, from Apple's Human Interface Guidelines. Google's Material guidance recommends 48 by 48 density-independent pixels, with about 8 of spacing between neighbouring targets. The Web Content Accessibility Guidelines set a minimum of 24 by 24 CSS pixels at level AA in version 2.2, and 44 by 44 at the stricter AAA level. The visible icon can be smaller than the target. Padding makes up the difference."
    },
    {
      "table": {
        "head": [
          "Source",
          "Recommended target",
          "Notes"
        ],
        "rows": [
          [
            "Apple Human Interface Guidelines",
            "44 x 44 pt",
            "Common baseline for iOS and the web."
          ],
          [
            "Material Design",
            "48 x 48 dp",
            "About 8 dp between neighbouring targets."
          ],
          [
            "WCAG 2.2, level AA",
            "24 x 24 CSS px",
            "The minimum, with some spacing exceptions."
          ],
          [
            "WCAG 2.2, level AAA",
            "44 x 44 CSS px",
            "Target size enhanced criterion."
          ]
        ]
      }
    },
    {
      "p": "Placement matters as much as size. Put primary actions within easy reach at the bottom of the screen, keep tappable items away from the very edge where cases and gestures interfere, and leave room around the home indicator by respecting safe-area insets. Text inputs should use a font size of at least 16px, because Safari on iPhone zooms the page when focusing a smaller one, which looks like a bug."
    },
    {
      "ul": [
        "Make whole list rows tappable, not just the small arrow at the end.",
        "Use the right input type and inputmode so the correct keyboard appears.",
        "Test on a real mid-range Android phone, not only on a new flagship.",
        "Support landscape and large text sizes without cutting off buttons."
      ]
    },
    {
      "h": "4. Performance feel: speed is partly perception"
    },
    {
      "p": "Actual speed and perceived speed are different things, and both count. Usability research has long used three rough thresholds for response time: around 0.1 seconds feels instant, around 1 second keeps a person's train of thought unbroken, and around 10 seconds is the limit of holding attention before they drift away. These figures come from classic work by Jakob Nielsen and earlier researchers, and they remain a useful rule of thumb rather than a precise law."
    },
    {
      "fact": {
        "n": "0.1 / 1 / 10",
        "l": "seconds, the three classic response-time limits",
        "d": "Under about a tenth of a second feels instant. Up to about a second the flow of thought continues. Beyond ten seconds, attention is lost and people want to do something else. Design each wait against the nearest threshold."
      }
    },
    {
      "p": "Loading states are how you work within those limits. A skeleton screen, which is a grey outline of the content to come, shows that something is on its way and keeps the layout stable so nothing jumps when data arrives. Use a spinner for short waits of unknown length and a progress bar when you can estimate completion. For anything longer than a few seconds, say what is happening."
    },
    {
      "p": "Optimistic updates push this further. When someone likes a post or ticks a task, update the screen immediately and send the request in the background, reverting with a clear message only if it fails. Combined with caching the last screen, it makes a slow network feel much faster than it is."
    },
    {
      "steps": [
        {
          "t": "Respond within 100 milliseconds",
          "d": "Change the button, ripple or highlight at once. This is purely visual and needs no network."
        },
        {
          "t": "Show structure early",
          "d": "Render the page frame and skeletons first, then fill in data as it arrives."
        },
        {
          "t": "Keep the layout still",
          "d": "Reserve space for images and ads so content does not jump while loading."
        },
        {
          "t": "Explain long waits",
          "d": "After a few seconds, say what is happening and offer a way to cancel."
        },
        {
          "t": "Cache the last good state",
          "d": "Show the previous data straight away and refresh it quietly."
        }
      ]
    },
    {
      "ul": [
        "Compress and size images properly, and lazy-load those below the fold.",
        "Animate with transform and opacity, and keep transitions between about 150 and 300 milliseconds.",
        "Respect prefers-reduced-motion for people who are sensitive to movement.",
        "Keep the app small, since data is expensive and many phones have little storage."
      ]
    },
    {
      "h": "5. Trust: the app stays calm when things go wrong"
    },
    {
      "p": "Trust is built less by what the app does when everything works and more by what it does when something fails. Networks drop. Servers time out. Power goes. In many places these are ordinary events, not rare ones, so offline kindness is a core feature rather than an extra."
    },
    {
      "p": "When the connection disappears, say so plainly, keep what the person typed and queue the action to send when the network returns. Show clearly which things are saved on the device, which are waiting and which are done. Avoid the pattern where a form quietly fails and the person finds out three days later."
    },
    {
      "p": "For money and sensitive actions, trust also means exactness and reassurance. Show the amount and recipient before confirming, give a reference after, and make the status of a pending transfer visible. Say how to reach a human. Small signals add up too: a consistent name for things, real support contact details, and a clear statement of what you do with personal data."
    },
    {
      "pull": "Trust is built by the moments where nothing goes wrong, and by how gracefully things go when it does."
    },
    {
      "ul": [
        "Show when data was last updated if it can be out of date.",
        "Let people export or delete their data without emailing support.",
        "Keep security prompts rare and explain them when they appear.",
        "Give failed actions a Retry button, not only a message."
      ]
    },
    {
      "checklist": {
        "title": "Before you ship",
        "items": [
          "Every list has an empty state",
          "Every request has a loading state",
          "Every error has a next step",
          "Every button has a pressed state",
          "Tap targets are at least 44px with room between them",
          "Drafts and filters survive a refresh or a returning visit",
          "Offline and slow-network behaviour has been tested on a real phone",
          "Every important action ends with a clear confirmation"
        ]
      }
    }
  ]
});
