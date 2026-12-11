/* ---------------------------------------------------------------------------
 * data/posts/the-three-second-test-for-any-screen.js
 * Blog post. Category: ui-ux. Published: 2026-11-30. Layout: poster. Block types: p, h, fact, steps, cards, myths, ranked, example, slides.
 * ------------------------------------------------------------------------- */
"use strict";

window.CONTENT.posts.push({
  "slug": "the-three-second-test-for-any-screen",
  "img": "https://images.unsplash.com/photo-1618788372246-79faff0c3742?auto=format&fit=crop&w=1400&q=70",
  "credit": "Faizur Rehman",
  "cat": "ui-ux",
  "tag": "UI/UX",
  "date": "2026-11-30",
  "layout": "poster",
  "title": "The three-second test for any screen",
  "excerpt": "A simple habit for checking whether a screen makes sense, before you spend a week polishing it. Three seconds, one stranger, three questions.",
  "body": [
    {
      "p": "Polish comes last. Before colour, before animation, before the argument about the shade of grey, check that a stranger can understand the screen at a glance. This test takes three seconds and no tools, and it fails more often than designers like to admit."
    },
    {
      "p": "Below is the whole method: how to run it, what to ask, how to read the answers, and what to fix first. Use it on a homepage, a checkout step, a dashboard or an app's first screen. If a screen cannot pass in three seconds, no amount of finishing will rescue it."
    },
    {
      "fact": {
        "n": "3s",
        "l": "is about all a visitor gives you",
        "d": "Treat it as a working rule, not a law of nature. People decide quickly whether a screen is for them, and a confusing first impression is hard to undo."
      }
    },
    {
      "h": "Why a glance beats a study"
    },
    {
      "p": "Most usability advice assumes patient users who read everything. Real behaviour is closer to scanning. People land, look for a sign that they are in the right place, and decide whether to invest more attention. A glance test measures that first decision directly."
    },
    {
      "p": "It also strips away your own knowledge. You know what the product does, where the menu hides and what the icon means. A stranger has none of that. Three seconds is short enough that they can only use what is on the screen, which is exactly the situation of every new visitor."
    },
    {
      "p": "The test works best on screens with a single job: a landing page, a pricing page, an app's home. It is less suited to a complex tool where understanding grows with use. Even there, the first screen after sign-in should pass, since it sets the tone for everything that follows."
    },
    {
      "h": "Run it in five minutes"
    },
    {
      "p": "You need a phone, a person who has never seen the screen, and a timer. A colleague from another team works. A family member works. The designer who built it does not, because they already know the answers."
    },
    {
      "steps": [
        {
          "t": "Show",
          "d": "Open the screen on a phone and hand it over. Say nothing about what it is."
        },
        {
          "t": "Hide",
          "d": "After three seconds, take it back or lock the screen. Do not let them scroll."
        },
        {
          "t": "Ask",
          "d": "What is this? What can you do here? What would you tap first?"
        },
        {
          "t": "Record",
          "d": "Write their exact words. Do not correct them or explain."
        },
        {
          "t": "Repeat",
          "d": "Do it with four more people. Patterns appear by the fifth."
        }
      ]
    },
    {
      "p": "The rule that matters most is silence. The moment you explain, you have contaminated the test. Wrong answers are the most valuable ones, because they show you what the screen is really saying, as opposed to what you meant it to say."
    },
    {
      "h": "Three questions, three problems"
    },
    {
      "p": "Each question diagnoses a different failure. If people cannot say what the screen is, the headline and imagery are not doing their job. If they cannot say what they can do, the actions are buried or unclear. If they tap somewhere you did not intend, your hierarchy is pointing the wrong way."
    },
    {
      "cards": [
        {
          "t": "What is this?",
          "d": "Tests the headline, the main image and the name. A good answer is a short phrase, not a guess.",
          "tag": "Purpose"
        },
        {
          "t": "What can you do here?",
          "d": "Tests the actions and labels. People should name the main verb: book, buy, sign in, read.",
          "tag": "Action"
        },
        {
          "t": "What would you tap first?",
          "d": "Tests hierarchy. If it is not your primary button, something louder is stealing attention.",
          "tag": "Priority"
        }
      ]
    },
    {
      "h": "Read the answers honestly"
    },
    {
      "p": "The temptation is to explain away every miss. 'They did not look properly.' 'They would know in real life.' Resist it. A real visitor arrives with less context than your test participant, in a worse mood, on a slower connection."
    },
    {
      "myths": [
        {
          "myth": "They only failed because it was too fast.",
          "truth": "Speed is the point. If three seconds is too short, the screen is asking for effort the visitor has not agreed to give."
        },
        {
          "myth": "Our users already know us, so it does not matter.",
          "truth": "Returning users skim even faster. Familiar people still need to find the one thing they came for."
        },
        {
          "myth": "A clever headline will make people curious.",
          "truth": "Curiosity helps only after clarity. A plain sentence beats a puzzle on a first screen."
        },
        {
          "myth": "More options means more chances to convert.",
          "truth": "Each extra choice slows the decision. One clear primary action usually beats five equal ones."
        }
      ]
    },
    {
      "h": "What to fix first"
    },
    {
      "p": "Do not fix everything at once. Work down a priority order, because the earlier items change what the later ones need. A screen with a clear purpose often needs far less decoration than one where nobody understands the point."
    },
    {
      "ranked": [
        {
          "t": "The headline",
          "d": "Say what it is and who it is for in plain words. Remove cleverness."
        },
        {
          "t": "The primary action",
          "d": "One obvious button with a verb on it. Make it the loudest thing on screen."
        },
        {
          "t": "The image",
          "d": "Show the real product or the real result. Generic stock imagery tells people nothing."
        },
        {
          "t": "The supporting text",
          "d": "Cut it by half. Move the detail below the first screen."
        },
        {
          "t": "The navigation",
          "d": "Fewer items, plain names. Keep the main action out of the menu."
        }
      ]
    },
    {
      "h": "Before and after"
    },
    {
      "p": "Here is an illustrative example of how the test changes a screen. Imagine a first screen for a small tailoring business, with a cursive headline, a hero photo of fabric and a menu of eight items. Five testers say it is 'something to do with fashion', and three tap the menu."
    },
    {
      "example": {
        "title": "A first-screen headline, tested",
        "items": [
          {
            "label": "Before",
            "text": "Crafted with passion since day one",
            "good": false
          },
          {
            "label": "After",
            "text": "Custom suits and traditional wear, made in Lagos and ready in two weeks",
            "good": true
          },
          {
            "label": "Before",
            "text": "Explore",
            "good": false
          },
          {
            "label": "After",
            "text": "Book a fitting",
            "good": true
          }
        ]
      }
    },
    {
      "p": "The rewrite names what is sold, where, and how long it takes, and the button says what happens next. Nothing about the visual style needed to change for the testers to answer correctly. That is how often the problem is wording and order rather than appearance."
    },
    {
      "h": "Questions people ask"
    },
    {
      "qa": [
        {
          "q": "Do I really need five people?",
          "a": "Five is a practical minimum. Two or three can mislead you, while by the fifth person the same misunderstandings usually repeat, which tells you they are real."
        },
        {
          "q": "What if testers disagree?",
          "a": "Disagreement is information. Group the answers and look for the most common misreading. Fix that first, then re-test with fresh people."
        },
        {
          "q": "Can I run it remotely?",
          "a": "Yes. Send a screenshot with a timer, or share your screen for three seconds, then ask the questions by call or message. In person is better, but remote is far better than nothing."
        },
        {
          "q": "Does it work for desktop screens?",
          "a": "It does, but test mobile first. If a phone-sized version is clear, the larger layout usually has room to be clearer."
        },
        {
          "q": "What counts as a pass?",
          "a": "At least four of five people can say what it is and what to do, and most name your primary action as what they would tap first."
        }
      ]
    },
    {
      "h": "Make it a habit"
    },
    {
      "p": "The test is cheap enough to repeat at every stage. Run it on a paper sketch, on a rough layout, on a staging build and again a week after launch. Each round takes ten minutes, and each catches a different kind of mistake."
    },
    {
      "p": "It also changes conversations. When a stakeholder wants to add a banner, a second headline or a pop-up, ask whether the change helps a stranger pass the test. It turns a debate about taste into a question with an observable answer."
    },
    {
      "slides": [
        {
          "t": "Every new screen",
          "d": "Test the sketch before the layout, the layout before the build."
        },
        {
          "t": "Every redesign",
          "d": "Run the old and new versions side by side with different people."
        },
        {
          "t": "Every campaign page",
          "d": "A stranger should recognise the ad's promise within three seconds."
        },
        {
          "t": "Every quarter",
          "d": "Re-test your top five screens. Content creeps, and clarity erodes."
        }
      ]
    },
    {
      "cards": [
        {
          "t": "Use real people",
          "d": "Pick people who match your customers, not your team.",
          "tag": "Who"
        },
        {
          "t": "Use real devices",
          "d": "Test on a mid-range phone with ordinary brightness.",
          "tag": "Where"
        },
        {
          "t": "Use real content",
          "d": "Placeholder text passes tests that real text fails.",
          "tag": "What"
        }
      ]
    },
    {
      "p": "Your next step takes ten minutes. Pick the screen that matters most to your business, find five people who have never seen it, and run the three questions. Write down what they said, circle the first misunderstanding, and fix only that. Then test again."
    }
  ]
});
