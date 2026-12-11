/* ---------------------------------------------------------------------------
 * data/posts/forms-people-actually-finish.js
 * Blog post. Category: ui-ux. Published: 2026-09-16. Layout: story. Block types: p, h, pull, table, example, timeline, checklist.
 * ------------------------------------------------------------------------- */
"use strict";

window.CONTENT.posts.push({
  "slug": "forms-people-actually-finish",
  "cat": "ui-ux",
  "tag": "UI/UX design",
  "date": "2026-09-16",
  "layout": "story",
  "title": "Forms people actually finish",
  "excerpt": "Most forms lose people halfway. Follow one illustrative sign-up form through four rounds of fixes to see what actually moves completion.",
  "body": [
    {
      "p": "Imagine a small company that books deliveries for shops across Lagos. Its enquiry form sits on the homepage, and every week the owner, Tunde, looks at the same disappointing picture: plenty of people open the form, and far fewer send it. This is an illustrative scenario, a composite of problems we see often, not a report on a real client."
    },
    {
      "p": "We will follow the form through four chapters. Each one fixes a different kind of friction, and each shows a habit you can apply to your own forms. The numbers are not the point. The order of the fixes is, because the cheapest and biggest wins come first."
    },
    {
      "h": "Chapter one: the form that asked everything"
    },
    {
      "p": "The original form had fourteen fields. Company name, registered address, contact person, job title, two phone numbers, email, delivery volume, vehicle preferences, budget, how they heard about the business, and a large comments box. Every field had been added by someone with a good reason, and nobody had ever removed one."
    },
    {
      "p": "When we sat beside a shop owner trying it on a phone, the problem was visible within seconds. She scrolled, sighed, and said she would send a message on WhatsApp instead. The form did not feel like a request for a quote. It felt like an application, and she was not ready to apply for anything."
    },
    {
      "pull": "Every field had a good reason. None of them had a customer who asked for it."
    },
    {
      "p": "The fix was a ruthless question for each field: do we need this to send a first reply? Name, phone number and a short description of the delivery survived. The rest moved to the follow-up call, where Tunde could ask them in conversation and only when relevant."
    },
    {
      "table": {
        "head": [
          "Field",
          "Needed for first reply?",
          "Decision"
        ],
        "rows": [
          [
            "Name",
            "Yes",
            "Keep"
          ],
          [
            "Phone number",
            "Yes",
            "Keep"
          ],
          [
            "What needs delivering",
            "Yes",
            "Keep, as a short text box"
          ],
          [
            "Budget",
            "No",
            "Ask on the call"
          ],
          [
            "Registered address",
            "No",
            "Ask when quoting"
          ],
          [
            "How did you hear about us",
            "No",
            "Ask on the call"
          ]
        ]
      }
    },
    {
      "h": "Chapter two: labels, hints and the keyboard"
    },
    {
      "p": "With three fields left, the next problems were quieter. The old form used placeholder text inside the boxes as labels. The moment someone started typing, the label vanished, and anyone interrupted mid-way returned to a half-filled form with no idea what each box was for."
    },
    {
      "p": "We moved labels above the fields and kept them visible at all times. Placeholders were reserved for short examples, such as the shape of a phone number. A label should be plain and specific: 'Phone number', not 'Contact'. If a field needs a hint, put it in small text beneath the label, not inside the box."
    },
    {
      "p": "Then we looked at what happens when a thumb meets the screen. The phone field now opens the numeric keypad, using the right input type and a telephone input mode. The name field turns on browser autofill with the proper autocomplete attributes, so a returning visitor can complete it in a tap. Text in the fields is at least 16 pixels, which stops some mobile browsers from zooming in on focus."
    },
    {
      "example": {
        "title": "The same field, before and after",
        "items": [
          {
            "label": "Before",
            "text": "A box reading 'Enter contact details' that disappears when you type",
            "good": false
          },
          {
            "label": "After",
            "text": "A visible label, 'Phone number', with a hint beneath: 'We will call you on this number'",
            "good": true
          }
        ]
      }
    },
    {
      "pull": "A placeholder is a hint, not a label. The moment you type, it is gone."
    },
    {
      "h": "Chapter three: errors that help instead of scold"
    },
    {
      "p": "Tunde's original form checked everything only when the button was pressed. If anything was wrong, the page reloaded, wiped the fields and showed a red banner at the top saying 'Invalid input'. Several visitors, we learned, retyped everything once and then left."
    },
    {
      "p": "We changed three things. Validation now runs when someone leaves a field, not on every keystroke, since an error shown while you are halfway through typing an email address is simply rude. Messages sit next to the field they concern, and they say what to do. And nothing the person typed is ever cleared because of an error."
    },
    {
      "p": "We also stopped demanding formats the computer could handle itself. The phone field accepts spaces, dashes and the plus sign, and tidies them afterwards. A rule such as 'no spaces allowed' is the form's job to solve, not the customer's. Error colour alone is never enough, so each message carries an icon or the word 'Error', which also helps people who cannot distinguish red from green."
    },
    {
      "example": {
        "title": "Error messages, rewritten",
        "items": [
          {
            "label": "Before",
            "text": "Invalid input",
            "good": false
          },
          {
            "label": "After",
            "text": "That phone number looks short. Nigerian mobile numbers have 11 digits when they start with 0.",
            "good": true
          },
          {
            "label": "Before",
            "text": "Required field",
            "good": false
          },
          {
            "label": "After",
            "text": "Please add your name so we know who to ask for.",
            "good": true
          }
        ]
      }
    },
    {
      "h": "Chapter four: after the button"
    },
    {
      "p": "The last change was the one nobody had thought of as part of the form at all. The old button said 'Submit', and pressing it produced a small green tick that faded in two seconds. People had no idea whether anything had happened, and some pressed it again, sending duplicates."
    },
    {
      "p": "The button now says 'Send my request', turns to a loading state when pressed and is disabled until the response arrives. The confirmation stays on screen and says what happens next, in order. An email arrives a few minutes later repeating what was sent, so a visitor who closes the tab still has a record."
    },
    {
      "timeline": [
        {
          "t": "Immediately",
          "d": "On-screen confirmation that stays put"
        },
        {
          "t": "Within minutes",
          "d": "An email repeating what they sent"
        },
        {
          "t": "Same working day",
          "d": "A phone call from a named person"
        },
        {
          "t": "Within two days",
          "d": "A written quote, or an honest no"
        }
      ]
    },
    {
      "pull": "People forgive a long wait far more easily than they forgive silence."
    },
    {
      "h": "Chapter five: when the form really must be long"
    },
    {
      "p": "Not every form can be three fields. Tunde's business also needs an account application for regular customers, with a business name, delivery addresses and payment details. Here the answer is not to hide the length but to make it feel manageable, and to be honest about it from the first screen."
    },
    {
      "p": "We split the application into short steps with a clear title and a visible count, such as 'Step 2 of 4: Delivery addresses'. Each step holds one topic and fits on a single phone screen where possible. Progress is saved as people go, so a power cut or a dropped connection, both familiar in Lagos, costs them a minute rather than twenty."
    },
    {
      "p": "A back button that works matters just as much. People need to review and correct earlier answers without losing the later ones. The final step shows a plain summary of everything entered, with an edit link beside each group, so nobody has to wonder whether a typing slip is about to be sent."
    },
    {
      "p": "Finally, we tested the whole flow with a keyboard alone and with a screen reader switched on. Focus moves to the first field of each new step, errors are announced when they appear, and every control can be reached in a sensible order. These checks take under an hour, and they catch problems that would otherwise exclude real customers."
    },
    {
      "h": "What the story teaches"
    },
    {
      "p": "Look back over the four chapters and a pattern appears. The first fix removed work. The second removed confusion. The third removed fear of getting it wrong. The fourth removed uncertainty about what comes next. Those are the four reasons people abandon forms, and they are worth checking in that order."
    },
    {
      "p": "Notice too what we did not do. We did not redesign the colours, add animation or introduce a clever multi-step wizard. Multi-step forms can help when a form is long for good reason, but for a three-field enquiry they only add clicks. Fix the basics first, and then measure before adding anything."
    },
    {
      "checklist": {
        "title": "Audit your own form",
        "items": [
          "Every field is needed for the first reply",
          "Labels are visible above each field, always",
          "Touch targets are at least 44 by 44 pixels",
          "The right keyboard opens for phone, email and numbers",
          "Autofill attributes are set on name, email and phone",
          "Errors appear beside the field and say how to fix it",
          "Nothing typed is lost after an error",
          "The button names the action, and shows progress",
          "The confirmation says what happens next"
        ]
      }
    },
    {
      "p": "Your next step: open your own form on a real phone, on mobile data, and complete it as a stranger would. Time it, write down every moment you hesitate, and fix the first three. Then check how many people finish it a month later, using whatever analytics you already have, and let the numbers decide what to tackle next."
    }
  ]
});
