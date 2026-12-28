/*
  EVERYTHING YOU NEED TO EDIT FOR THIS CASE STUDY LIVES IN THIS FILE.

  The post is based only on the Tata Capital screen in Figma.
  Anything in [square brackets] still needs an answer from you.

  feeling  must match a character in characters.js
  tone     "high" or "low"; used by the "Sort by" menu
  answer   one string per paragraph; the first two lines show as the preview
*/

window.CASE_STUDY = {
  id: "tata-capital",
  kind: "poc",
  community: "r/casestudies",
  author: "u/soniya",
  authorInitial: "S",
  posted: "Tata Capital",
  flair: "POC",

  title: "How we fitted a business’s credit and payments on one dashboard",
  summary:
    "A dashboard idea for Tata Capital’s business finance customers, shown as one desktop screen. It puts the credit limit, the payments due and every corporate account in one place, with a button beside most things that need doing.",

  images: [
    // Slides with "video" are animations. "src" is the still shown before each one plays.
    { video: "images/tata-capital/hero.mp4", src: "images/tata-capital/hero.jpg", alt: "Animation that ends on the Tata Capital business dashboard on navy with limit, payment, account and promo cards and a bottom menu", caption: "The whole dashboard" },
    { video: "images/tata-capital/design-system.mp4", src: "images/tata-capital/design-system.jpg", alt: "Animation that ends on a grid of panels with the Archivo typeface, eight colours, a photo of papers and glasses, nine icons, buttons and a yellow trend card", caption: "The design system: type, colours, icons and controls" },
    { video: "images/tata-capital/limit-gauge.mp4", src: "images/tata-capital/limit-gauge.jpg", alt: "Animation that ends on a large blue gauge over a pale 67%, with available limit, total limit and corporate accounts below", caption: "How much credit is left" },
    { video: "images/tata-capital/payment-cards.mp4", src: "images/tata-capital/payment-cards.jpg", alt: "Animation that ends on four cards on navy: upcoming payments, trend report, mobile app and overdue payments", caption: "What’s due, what’s late and what’s next" },
    { video: "images/tata-capital/corporate-accounts.mp4", src: "images/tata-capital/corporate-accounts.jpg", alt: "Animation that ends on a corporate accounts table on blue with the JCB India row open, showing limits, payment history and actions", caption: "One account opens inside the list" },
    { video: "images/tata-capital/payment-history.mp4", src: "images/tata-capital/payment-history.jpg", alt: "Animation that ends on Green, red and grey dots along a timeline with a pop-up showing ₹17,29,248 due and a Pay now button", caption: "Payment history as a line of dots" },
    { video: "images/tata-capital/bottom-menu.mp4", src: "images/tata-capital/bottom-menu.jpg", alt: "Animation that ends on five tall icon tiles, with Dashboard large on yellow, above a floating menu", caption: "The five sections of the bottom menu" },
    { src: "images/tata-capital/02.jpg", alt: "Limit Overview card with a blue gauge over a large pale 67%, and the available limit, total limit and corporate accounts below", caption: "The credit limit, drawn as a gauge" },
    { src: "images/tata-capital/03.jpg", alt: "Upcoming Payments and Overdue Payments cards beside a yellow Trend Report card about missed payments", caption: "What’s due, what’s late, and a look back" },
    { src: "images/tata-capital/04.jpg", alt: "Corporate Accounts table with four companies listed and the JCB India row open to show its limit, payments and actions", caption: "One account opens without leaving the list" },
    { src: "images/tata-capital/05.jpg", alt: "Close-up of Payment History, a line of green, red and grey dots with a pop-up showing an amount due and a Pay now button", caption: "Payment history as a line of dots" }
  ],

  facts: [
    ["My role", "[Your role]"],
    ["Timeline", "[How long]"],
    ["Worked with", "[Who]"],
    ["Platform", "Desktop web dashboard"]
  ],

  body: [
    {
      heading: "The idea",
      text: [
        "This POC shows what a business could see when it signs in to Tata Capital. The sample customer is called Mr. Motors, and the accounts listed under it belong to larger companies such as JCB India and SKODA Auto India.",
        "[Who asked for this POC, and what did they want to see? Was there an existing dashboard you were asked to improve?]"
      ]
    },
    {
      heading: "The design",
      text: [
        "Each topic gets its own rounded card on a navy background. Most buttons are bright yellow, so the next step is easy to spot. The overdue card also has a red glow in one corner.",
        "The accounts sit in a table. Opening a row shows that company’s limit, what is owed and its payment history, while the other accounts stay in view. The main menu floats at the bottom of the screen, with Dashboard selected."
      ]
    },
    {
      heading: "What the POC covers",
      list: [
        "A gauge for the credit limit",
        "Upcoming and overdue payments, and a trend report on missed ones",
        "A corporate accounts table with filter, search, and export and share icons",
        "An opened account with payment history, a limit warning and shortcuts to request money or a statement",
        "Cards for the mobile app and a GST-backed loan",
        "A bottom menu for approvals, transactions, applications and service requests"
      ]
    },
    {
      heading: "What happened",
      text: [
        "[Did Tata Capital go ahead with this idea? Say what they thought of it and what came next, if you can share it.]"
      ]
    }
  ],

  // Each answer is a prompt for Soniya. Replace the whole bracket with your own words.
  comments: [
    {
      feeling: "curious", when: "", tone: "high",
      question: "Why dots for the payment history, when a chart or a plain list would do?",
      answer: [
        "[Explain where the dots came from. Say what one dot stands for, what green, red and grey mean, what else you tried, and how someone who can’t tell red from green would read it.]"
      ]
    },
    {
      feeling: "panic", when: "", tone: "low",
      question: "The open JCB row has three figures, a timeline, a warning and six buttons. Was it ever too much?",
      answer: [
        "[Tell the story of the open row. What did you put in first, what did you take out, and how did you decide that Pay now should appear twice?]"
      ]
    },
    {
      feeling: "brave", when: "", tone: "high",
      question: "A floating bottom menu feels like a phone app. What made you try it on a desktop dashboard?",
      answer: [
        "[Say why you chose a bottom menu over a side or top one, what the risks were on a long page, and how the team or the client reacted when you showed it.]"
      ]
    },
    {
      feeling: "doubt", when: "", tone: "low",
      question: "Does 67% on the gauge mean the limit is used up or still available?",
      answer: [
        "[Say what the 67% was meant to show and how it should relate to the available and total limit beneath it. Then say whether you would label the gauge differently now, and how you would check that people read it correctly.]"
      ]
    },
    {
      feeling: "regret", when: "", tone: "low",
      question: "If you had one more week on this, what would you change first?",
      answer: [
        "[Pick one real thing, such as making the sample figures and dates agree, designing the empty space under the loan card, or showing the screen on a smaller laptop. Say why it matters and what you would do.]"
      ]
    }
  ]
};
