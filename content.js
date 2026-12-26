/*
  EVERYTHING YOU NEED TO EDIT FOR A CASE STUDY LIVES IN THIS FILE.

  The post is based on the MOBiUS screens in Figma and Soniya's own account.
  Anything in [square brackets] still needs an answer from you.

  feeling  must match a character in characters.js
  tone     "high" or "low"; used by the "Sort by" menu
  answer   one string per paragraph; the first two lines show as the preview
*/

window.CASE_STUDY = {
  community: "r/casestudies",
  author: "u/soniya",
  authorInitial: "S",
  posted: "DMI Finance",
  flair: "UX case study",

  title: "How we designed a loan that works like a subscription, in five days",
  summary:
    "DMI Finance had an idea for a loan that pays out in parts over time, and no product yet. I ran a two-day sprint to work out what it was, then designed it end to end in time for their management presentation that Friday.",

  // The first slide is the animation. "src" is the still shown before it plays.
  images: [
    { video: "images/01-mobius.mp4", src: "images/01-mobius-poster.jpg", alt: "Animation of three iPhones: the middle one goes from the MOBiUS story, to choosing a frequency, to an activated plan", caption: "From first look to activated plan" },
    { src: "images/02-choose.jpg", alt: "Landing page, frequency choice and loan summary screens", caption: "Pick a frequency, then see the full cost" },
    { src: "images/03-verify.jpg", alt: "Selfie check, address confirmation and bank verification screens", caption: "Selfie, address and a ₹1 bank check" },
    { src: "images/04-e-mandate.jpg", alt: "Loan details with an e-Mandate tooltip, e-Mandate setup and failure screens", caption: "Explaining the e-Mandate, and when it fails" },
    { src: "images/05-come-back.jpg", alt: "Exit prompt, resume banner and application under review screens", caption: "Leaving, coming back and waiting" },
    { src: "images/06-manage.jpg", alt: "Dashboard, subscription details and unsubscribe screens", caption: "Life after activation, including how to leave" }
  ],

  facts: [
    ["My role", "Sprint lead, UX and UI"],
    ["Timeline", "Monday to Friday"],
    ["Worked with", "DMI team, developers"],
    ["Platform", "Mobile app"]
  ],

  body: [
    {
      heading: "The brief",
      text: [
        "When DMI Finance came to the table, all they had were thoughts. Most loan apps were racing to offer ₹1 lakh or ₹2 lakh up front. DMI wanted to explore a loan for people who don’t need that much on day one: Gen Z and younger millennials, early in their working lives.",
        "The goal wasn’t to launch. It was to test a hypothesis, and to give the CEO and management something real to react to."
      ]
    },
    {
      heading: "The product",
      text: [
        "MOBiUS mixes the idea of an EMI with a loan app. You sign up, choose how often you want to be paid, and the money arrives in parts. In the final screens that’s ₹25,000 every 6 months or ₹50,000 every 12 months, for five years, repaid monthly."
      ]
    },
    {
      heading: "What I did, Monday to Friday",
      list: [
        "Ran a two-day sprint with the client to pin down the concept",
        "Designed the UX and the UI, end to end",
        "Presented the designs to the DMI team, whose product leads took them to management on Friday",
        "Worked with the developers on how to build it, and stayed in constant touch with the DMI team"
      ]
    },
    {
      heading: "What happened",
      text: [
        "Management gave it the nod and the app went into development. It was later shelved when the company’s priorities changed, so there are no launch numbers to share."
      ]
    }
  ],

  // Comments only cover what the description above doesn't.
  comments: [
    {
      feeling: "empathy", when: "The user", tone: "high",
      question: "Why would anyone want less money up front?",
      answer: [
        "Think of a young working professional who gets the whole amount at once. Would they realise how quickly it can run out? A lump sum makes it easy to take rash decisions.",
        "When the money comes in parts, you’re more likely to use it for exactly what you meant it for. That was the hypothesis, and it’s what made the concept interesting."
      ]
    },
    {
      feeling: "stuck", when: "The sprint", tone: "low",
      question: "What was the biggest hurdle, and how did you get past it?",
      answer: [
        "In the beginning, it was very confusing what the client wanted. We knew there was an EMI idea inside a loan, but not what the product was or how anyone would explain it.",
        "Talking it through with them in the sprint is what cleared it up. It showed us that the app had two jobs. It had to explain a product nobody had seen before, and it had to let people sign up for it in the same journey."
      ]
    },
    {
      feeling: "doubt", when: "2D to 3D", tone: "low",
      question: "Why did you drop the 2D version and go 3D?",
      answer: [
        "In phase one we explored 2D images. We moved to 3D because that was the trend, and DMI needed to look like an up-and-coming fintech that was modern, fresh and made for younger borrowers.",
        "The product was already different from everyone else’s. The visuals had another job: to make it feel like it belonged next to apps like CRED and Fi Money."
      ]
    },
    {
      feeling: "joy", when: "Friday", tone: "high",
      question: "What was the happiest moment?",
      answer: [
        "Finishing by Friday, and hearing that management were very impressed with the visuals, the animations and the product thinking. I had done the whole thing end to end, by myself, for a brand like DMI.",
        "It gave me confidence. Whatever the deadline is, if the client communication and the collaboration are good, you can move fast and still do quality work."
      ]
    },
    {
      feeling: "regret", when: "Looking back", tone: "high",
      question: "How did you feel when it was shelved?",
      answer: [
        "Now that I think about it, it wasn’t a bad thing. We were there to give management a view on the idea, and we did that. Plans change, priorities change, and that’s totally fine. I had a lot of fun building this."
      ]
    }
  ]
};
