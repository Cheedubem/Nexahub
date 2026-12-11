/* ---------------------------------------------------------------------------
 * data/posts/the-day-a-slow-website-cost-a-sale.js
 * Blog post. Category: web-development. Published: 2026-11-24. Layout: story. Block types: p, h, pull, table, steps, stats.
 * ------------------------------------------------------------------------- */
"use strict";

window.CONTENT.posts.push({
  "slug": "the-day-a-slow-website-cost-a-sale",
  "img": "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=1400&q=70",
  "credit": "James Harrison",
  "cat": "web-development",
  "tag": "Web Development",
  "date": "2026-11-24",
  "layout": "story",
  "title": "The day a slow website cost a sale",
  "excerpt": "A composite story about a bakery, a bridal order and nine seconds of loading, and the quiet fixes that followed.",
  "body": [
    {
      "p": "This is an illustrative story, a composite of situations we see often rather than an account of one named client. The bakery in it is imagined, but the numbers are the kind a small business might plausibly measure, and the mistakes are real ones that come up on almost every audit."
    },
    {
      "p": "Picture a small bakery in Lagos with a beautiful website. Large photographs, a warm logo, a menu that made you hungry. It also took close to nine seconds to appear on a phone, and nobody who worked there knew."
    },
    {
      "h": "Chapter one: the morning it happened"
    },
    {
      "p": "On a Thursday, a woman we will call Tolu was planning her sister's engagement party. She had three bakeries on her shortlist, a deadline of that afternoon to place a deposit, and a phone with a modest data bundle. She was on a danfo in traffic, which meant her signal rose and fell with every junction."
    },
    {
      "p": "She tapped the first bakery's link and watched a blank white screen. She switched to a messaging app, replied to a cousin, and came back. Still a spinner, with the logo only half drawn. By the time she returned a third time she had already opened the second shortlisted site, which showed prices and a WhatsApp button within three seconds."
    },
    {
      "pull": "She did not decide the first bakery was worse. She never saw it long enough to decide anything."
    },
    {
      "p": "The order, a large celebration cake and two trays of small chops, went to the competitor. The first bakery never knew it had been considered. Nothing appeared in its enquiry inbox, because a lost visitor leaves no message behind."
    },
    {
      "h": "Chapter two: what the owner saw"
    },
    {
      "p": "When the owner later heard that customers found the site slow, she was puzzled. She had tested it herself at home, over fast fibre, and it opened in about two seconds. This is the most common blind spot in small business websites: the person who commissions the site almost always sees it under the best possible conditions."
    },
    {
      "p": "Her phone, her router and her office were all better than the average customer's. Her browser also kept copies of the large files from previous visits, which hid the cost of the first load. A new visitor arrives with nothing saved, and must download everything from scratch."
    },
    {
      "p": "We asked her to try one experiment: open the page on a phone using mobile data, with the browser's data saver off and the cache cleared. The page took eight to nine seconds before the order button became usable. She watched it in silence for a while, then asked a fair question about why nobody had warned her."
    },
    {
      "h": "Chapter three: what was actually wrong"
    },
    {
      "p": "The audit took less than an hour, and the findings were ordinary. That is part of the lesson. There was no clever bug, only a pile of small habits that had never been questioned."
    },
    {
      "table": {
        "head": [
          "Problem found",
          "What it looked like",
          "Why it hurt"
        ],
        "rows": [
          [
            "Camera photos uploaded as they were",
            "Eight images, each over four megabytes",
            "Over 30 MB downloaded before the page settled"
          ],
          [
            "One huge image at the top",
            "A full-width hero photo with no size limit",
            "The first screen waited for the heaviest file"
          ],
          [
            "Fonts loaded in six styles",
            "Three families, several weights each",
            "Text stayed invisible while fonts arrived"
          ],
          [
            "A chat widget and a video background",
            "Both started loading immediately",
            "Competed with the menu for bandwidth"
          ],
          [
            "No caching rules",
            "Every return visit re-downloaded files",
            "Repeat customers paid the same cost each time"
          ]
        ]
      }
    },
    {
      "p": "None of these were mistakes in the design itself. The design was good. The problem was that each decision was made in isolation, by someone looking at a screen on a fast connection, and nobody had added the pieces up."
    },
    {
      "pull": "The site was designed for how it looked, and never for how it arrived."
    },
    {
      "h": "Chapter four: the fixes, in the order we did them"
    },
    {
      "p": "We started with the heaviest items, because the first fixes bring the largest gains. Photographs were resized to the width they were actually displayed at, then saved in a modern format such as WebP with sensible quality settings. Images below the first screen were set to load only when the visitor scrolled near them."
    },
    {
      "p": "Next came the fonts. The three families became one, in two weights, served from the same domain as the site. The text was set to show immediately in a fallback font and swap when the real one arrived, so that nobody stared at an empty page."
    },
    {
      "p": "The video background was replaced with a single still photograph, and the chat widget was delayed until after the page had finished loading. Finally, we added caching rules so that returning visitors reused files already on their phones. None of this changed what the bakery looked like. It changed how soon the bakery appeared."
    },
    {
      "p": "There was one more change that is easy to overlook. The site was hosted on a server in another continent, so every request travelled a long way and back. Moving the static files to a content delivery network with a presence closer to West Africa trimmed the waiting time on every single file, which adds up when a page asks for dozens of them."
    },
    {
      "p": "The owner was reluctant to touch anything that sounded technical, so we explained each change in terms of the customer's experience. A smaller image means less data spent. A cached font means a faster second visit. A delayed chat widget means the menu is ready first. Framed that way, every fix had an obvious owner and an obvious benefit, and the approvals took minutes instead of weeks."
    },
    {
      "steps": [
        {
          "t": "Resize and compress images",
          "d": "Match the file to its display size, use WebP or AVIF where supported, and aim for well under 200 KB per photograph."
        },
        {
          "t": "Load below-the-fold images lazily",
          "d": "Let the first screen load first and fetch the rest as the visitor scrolls."
        },
        {
          "t": "Cut the fonts to what is used",
          "d": "One family, two weights, and a sensible fallback while loading."
        },
        {
          "t": "Delay what is not urgent",
          "d": "Chat widgets, trackers and embedded media wait until the main content is ready."
        },
        {
          "t": "Turn on caching",
          "d": "Tell browsers to keep static files so the second visit is almost instant."
        }
      ]
    },
    {
      "h": "Chapter five: before and after"
    },
    {
      "p": "The figures below are the sort of before-and-after a site like this might record. They are presented as an example of the scale of improvement that is realistic from this kind of work, not as a promise or a universal result. Your own numbers will depend on your starting point and your visitors' connections."
    },
    {
      "stats": [
        {
          "n": "9 s",
          "l": "example load time on mobile data, before"
        },
        {
          "n": "2.5 s",
          "l": "example load time after the fixes"
        },
        {
          "n": "32 MB",
          "l": "example page weight before"
        },
        {
          "n": "1.4 MB",
          "l": "example page weight after"
        }
      ]
    },
    {
      "p": "A page that weighs 1.4 megabytes costs a visitor on a small bundle a fraction of what a 32 megabyte page does. That is more than a nicety. For many customers data is a real expense, and a site that respects it feels considerate in a way no slogan can match."
    },
    {
      "p": "The owner also noticed a change she had not expected. Enquiries through the WhatsApp button rose over the following weeks, and a few customers mentioned that the site felt smooth. That is the usual pattern: when pages stop being a struggle, people spend their attention on the product."
    },
    {
      "h": "Chapter six: the habit that kept it fast"
    },
    {
      "p": "A one-off cleanup is only half the job. Sites slow down again because of ordinary activity: a new seasonal banner, a gallery of fresh photographs, a marketing tag added by an agency. Each addition is small, and none of them feels like the cause when the page starts to drag a few months later."
    },
    {
      "p": "The bakery solved this with a short routine rather than a big process. Whoever uploaded a photograph used a simple resize step first, and a short note on the website's admin page listed the maximum file size and the preferred format. Once a month, the owner opened the site on a phone over mobile data and wrote down how long the order button took to appear."
    },
    {
      "table": {
        "head": [
          "Habit",
          "Who does it",
          "How often"
        ],
        "rows": [
          [
            "Resize and compress before uploading",
            "Whoever adds the photo",
            "Every upload"
          ],
          [
            "Time the home page on mobile data",
            "The owner",
            "Monthly"
          ],
          [
            "Review third-party scripts and widgets",
            "The developer",
            "Quarterly"
          ],
          [
            "Run a full speed audit",
            "The developer",
            "Twice a year"
          ]
        ]
      }
    },
    {
      "p": "Notice that nothing in that routine needs technical skill. It needs a clear rule, a named person and a calendar reminder. Most performance problems are management problems wearing technical clothes."
    },
    {
      "h": "Chapter seven: what we would tell any business"
    },
    {
      "p": "First, test like a customer, not like the owner. Use a mid-range phone, mobile data and a cleared cache, and do it before every major change. If you cannot get a device, browser developer tools can throttle the connection to a slow setting that is close enough for a first check."
    },
    {
      "p": "Second, set a budget for page weight and speed, and treat it as a rule. Decide that the home page will stay under, say, two megabytes, and that any new image or widget has to fit within it. A limit turns a vague wish into a decision that can be made at the moment someone uploads a photograph."
    },
    {
      "p": "Third, make the primary action fast above everything else. The order button, the phone number or the WhatsApp link should appear in the first second or two, even if the decorative parts of the page arrive later. People forgive a slow gallery. They rarely forgive a slow way to buy."
    },
    {
      "pull": "Speed is a kindness to people who are already in a hurry."
    },
    {
      "p": "If you take one step this week, open your own site on a phone, on mobile data, in the least convenient place you can find. Count the seconds before you could place an order. If you would not wait that long yourself, your customers will not either, and the fix is almost always simpler than it looks."
    }
  ]
});
