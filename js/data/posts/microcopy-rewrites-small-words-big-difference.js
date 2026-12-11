/* ---------------------------------------------------------------------------
 * data/posts/microcopy-rewrites-small-words-big-difference.js
 * Blog post. Category: ui-ux. Published: 2026-12-05. Block types: p, h, rewrite, table, checklist, tip, pull.
 * ------------------------------------------------------------------------- */
"use strict";

window.CONTENT.posts.push({
  "slug": "microcopy-rewrites-small-words-big-difference",
  "img": "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1400&q=70",
  "credit": "Kelly Sikkema",
  "cat": "ui-ux",
  "tag": "UI/UX",
  "date": "2026-12-05",
  "title": "Microcopy rewrites: small words, big difference",
  "excerpt": "Seven button labels, errors and empty states, rewritten. See the before, the after and the reason.",
  "body": [
    {
      "p": "Interface words are tiny, but they carry the whole conversation between a product and the person using it. A button label is a promise, an error message is an apology or an accusation, and an empty screen is either a dead end or an invitation. Most teams spend weeks on layout and colour and then fill the result with whatever text the developer typed at two in the morning."
    },
    {
      "p": "This post is a working collection of rewrites, grouped by the moments where words matter most: buttons, errors, empty states, confirmations and onboarding. Each group opens with the principles behind it, and every rewrite shows the before, the after and the reason. Some of them are written for Nigerian products specifically, with naira amounts, 11-digit phone numbers and bank transfers, because generic examples never survive contact with real users. Steal freely, then adapt the wording to your own voice."
    },
    {
      "h": "Buttons: say what happens next"
    },
    {
      "p": "A button is the point where someone commits. They are about to hand over time, money or personal details, and the label is the last thing they read before they do. Vague labels such as Submit or OK force people to guess the outcome, and guessing at the moment of commitment creates hesitation."
    },
    {
      "p": "Three principles cover most button copy. Start with a verb. Name the result, not the mechanism. And keep the label specific enough that it would still make sense if it were the only thing on the screen, which is exactly how screen reader users and people scanning quickly experience it."
    },
    {
      "rewrite": [
        {
          "before": "Submit",
          "after": "Send my request",
          "why": "A verb plus the outcome. People know what they are agreeing to."
        },
        {
          "before": "OK",
          "after": "Got it",
          "why": "On a message that only informs, the button should sound like a reply, not a form field."
        },
        {
          "before": "Continue",
          "after": "Continue to payment",
          "why": "Tells people what the next step is, so there are no surprises at the end of the flow."
        },
        {
          "before": "Pay now",
          "after": "Pay N15,000",
          "why": "Showing the amount on the button removes the last bit of doubt at checkout."
        },
        {
          "before": "Yes",
          "after": "Yes, delete my account",
          "why": "When the question is serious, the button repeats the action so it cannot be pressed by reflex."
        },
        {
          "before": "Click here to learn more",
          "after": "See how pricing works",
          "why": "Descriptive links work for screen readers and for people scanning the page."
        }
      ]
    },
    {
      "h": "Errors: help first, explain second"
    },
    {
      "p": "Nobody opens an app hoping to see an error. By the time one appears, the person is already a little annoyed, and the wording decides whether they stay calm or give up. A good error does three things in order: it says what went wrong in plain language, it says how to fix it, and where possible it does the fixing for them."
    },
    {
      "p": "Avoid codes, avoid blame and avoid jokes. Phrases such as Invalid input or You entered the wrong value point at the person. Put the problem on the system or the situation instead, and always keep what they typed. An error that also wipes the form is a second error."
    },
    {
      "rewrite": [
        {
          "before": "Error 403: invalid input",
          "after": "That phone number looks too short. Try again with 11 digits.",
          "why": "Tells people what went wrong and how to fix it."
        },
        {
          "before": "Password invalid",
          "after": "That password does not match. Reset it or try again.",
          "why": "Offers a way out instead of blaming the user."
        },
        {
          "before": "Required field",
          "after": "Add your email so we can send your receipt.",
          "why": "Gives the reason for the question, which makes it feel fair."
        },
        {
          "before": "Something went wrong",
          "after": "We could not save your changes. Check your connection and try again. Your edits are still here.",
          "why": "Names the failure, suggests an action and reassures people that nothing was lost."
        },
        {
          "before": "Payment failed",
          "after": "Your bank declined the payment. No money was taken. Try another card or pay by transfer.",
          "why": "The first question after a failed payment is whether money left the account. Answer it immediately."
        },
        {
          "before": "Invalid file type",
          "after": "Upload a JPG or PNG under 5 MB. Your file was a PDF.",
          "why": "States the rule and the mismatch together, so there is nothing to work out."
        }
      ]
    },
    {
      "h": "Empty states: a chance to guide"
    },
    {
      "p": "An empty state is the first thing many people see in a new product, which makes it one of the most valuable screens you will write. It appears when there is no data yet, no results for a search, or nothing left to do. Each of those situations needs different words, and the plain No data fits none of them."
    },
    {
      "p": "Explain what will live here, why it is empty, and offer one clear next action. If the emptiness is good news, such as an empty inbox, say so with a little warmth. If it is a failed search, suggest a broader term rather than leaving the person to start over."
    },
    {
      "rewrite": [
        {
          "before": "No data",
          "after": "No orders yet. When you get one, it will show up here.",
          "why": "An empty state is a chance to guide, not a dead end."
        },
        {
          "before": "No results",
          "after": "Nothing matches \"jollof tray\". Try a shorter word or check the spelling.",
          "why": "Echoes the search and offers a way forward."
        },
        {
          "before": "0 notifications",
          "after": "You are all caught up.",
          "why": "Empty can be good news. Say so."
        },
        {
          "before": "Your cart is empty",
          "after": "Your cart is empty. Browse this week's new arrivals.",
          "why": "Pairs the fact with the next action, as a link or button."
        },
        {
          "before": "No transactions",
          "after": "No transactions this month. Add money to your wallet to get started.",
          "why": "Names the time period and gives the first step."
        }
      ]
    },
    {
      "h": "Confirmations: close the loop"
    },
    {
      "p": "After an important action, people want to know three things: did it work, what exactly happened, and what comes next. A bare Success answers only the first. A confirmation should repeat the key detail, such as the amount, the recipient or the date, so the person can catch a mistake while it is still fixable."
    },
    {
      "p": "Confirmations also need to match the weight of the action. A saved setting deserves a quiet line of text. A transfer of money deserves a full screen with a reference number. Warnings before destructive actions are confirmations in reverse, and they should name the thing being destroyed and say plainly whether it can be undone."
    },
    {
      "rewrite": [
        {
          "before": "Successfully completed",
          "after": "Done. Your receipt is on its way to your email.",
          "why": "Confirms the result and what comes next."
        },
        {
          "before": "Are you sure you want to proceed?",
          "after": "Delete this project? You cannot undo this.",
          "why": "Names the action and the consequence."
        },
        {
          "before": "Transfer successful",
          "after": "N25,000 sent to Amaka Obi. Reference 48213. View receipt.",
          "why": "Repeats the detail that matters and gives a reference for later disputes."
        },
        {
          "before": "Changes saved",
          "after": "Saved. Your new prices are live on your shop page.",
          "why": "Says what the change affects, not only that it happened."
        },
        {
          "before": "Are you sure?",
          "after": "Leave without saving? Your edits to this page will be lost.",
          "why": "A warning that names what is at risk gets read; a generic one gets dismissed."
        }
      ]
    },
    {
      "h": "Onboarding: be warm, brief and honest"
    },
    {
      "p": "Onboarding copy has two jobs: get people to their first useful moment quickly, and make asking for their details feel reasonable. Every extra sentence delays the first and every unexplained question damages the second. Write the shortest version, then check that each field has a reason somebody could understand."
    },
    {
      "p": "Do not oversell. Claims such as Welcome to the future of banking read as noise. Say what the person can do in the next minute instead. And whenever you request something sensitive, such as a phone number, a BVN or location access, say why you need it and what you will do with it."
    },
    {
      "rewrite": [
        {
          "before": "Welcome to our platform!",
          "after": "Welcome, Tolu. Add your first product to open your shop.",
          "why": "Uses a name, and points to one action instead of a general greeting."
        },
        {
          "before": "Enter your BVN",
          "after": "Enter your BVN. We use it only to confirm your identity and it cannot be used to move money.",
          "why": "Explaining the purpose lowers the fear that comes with sensitive data."
        },
        {
          "before": "Allow location access",
          "after": "Allow location so we can show vendors near you. You can change this any time.",
          "why": "Gives the benefit and the exit in one sentence."
        },
        {
          "before": "Create account",
          "after": "Create my free account",
          "why": "States the cost, which is the question people are silently asking."
        },
        {
          "before": "Skip",
          "after": "Do this later",
          "why": "Skip feels like losing something. Later says it will still be there."
        }
      ]
    },
    {
      "h": "Tone: a quick do and do not"
    },
    {
      "p": "Voice stays the same across a product while tone shifts with the moment. A celebratory message after a successful payment should not sound like the one after a failed login. The table below is a compact reference you can paste into a style guide."
    },
    {
      "table": {
        "head": [
          "Situation",
          "Do",
          "Do not"
        ],
        "rows": [
          [
            "Error",
            "Be calm and specific. Say how to fix it.",
            "Blame the person, use codes or shout in capitals."
          ],
          [
            "Success",
            "Confirm briefly and state what happens next.",
            "Over-celebrate small things or use exclamation marks everywhere."
          ],
          [
            "Money",
            "Be exact: amounts, names, references and dates.",
            "Use vague words such as processed or pending without a reason."
          ],
          [
            "Waiting",
            "Say what is happening and roughly how long it will take.",
            "Leave a spinner with no explanation."
          ],
          [
            "Warnings",
            "Name the consequence plainly.",
            "Hide it in a generic Are you sure."
          ],
          [
            "Jargon",
            "Use the words customers use.",
            "Use internal terms such as entity, payload or authentication failed."
          ],
          [
            "Humour",
            "Keep it light and only when the moment is calm.",
            "Make jokes on error, payment or health screens."
          ]
        ]
      }
    },
    {
      "pull": "If a message does not say what is happening, what it means for the person and what to do next, rewrite it."
    },
    {
      "h": "A review pass you can run in an afternoon"
    },
    {
      "p": "Copy review does not need a separate project. Export every string in the product, or walk through each screen with a screenshot, and read them in order. You will find duplicates, contradictions and old placeholder text within the first hour. Fix the worst ten, ship them, and then keep the checklist below next to your pull request template."
    },
    {
      "checklist": {
        "title": "Copy review checklist",
        "items": [
          "Does every button start with a verb and name the result?",
          "Does every error say what happened and how to fix it?",
          "Does every empty state explain itself and offer a next step?",
          "Do confirmations repeat the key detail, such as the amount or recipient?",
          "Is the same thing always called the same thing?",
          "Would a first-time user understand every word without help?",
          "Does sensitive data come with a reason for asking?",
          "Is the tone calm in every failure state?",
          "Are links descriptive enough to be understood out of context?",
          "Have you read the messages out loud?"
        ]
      }
    },
    {
      "tip": "Read every message in your interface out loud. If you would not say it to a customer's face, change it."
    }
  ]
});
