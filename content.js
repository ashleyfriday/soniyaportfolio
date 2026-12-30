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

  title: "How we designed a loan that works like a subscription",
  summary:
    "DMI Finance had an idea for a loan that pays out in parts over time, and no product yet. We worked out what it was together in a workshop, then designed three screens to explain it and the application that follows.",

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
    ["My role", "UX and UI, agency side"],
    ["Year", "2023"],
    ["Worked with", "DMI’s product designers"],
    ["Platform", "Mobile app"]
  ],

  body: [
    {
      heading: "The brief",
      text: [
        "When DMI Finance came to the table, all they had were thoughts. Most loan apps were racing to offer ₹1 lakh or ₹2 lakh up front. DMI wanted to explore a loan for people who don’t need that much on day one: Gen Z and younger millennials, early in their working lives.",
        "The use case was hard to grasp at first, even for us. Why would someone take a loan that arrives in parts, and repay it every month? We held a workshop and went back and forth with DMI on that question."
      ]
    },
    {
      heading: "The product",
      text: [
        "MOBiUS mixes the idea of an EMI with a loan app. You sign up, choose how often you want to be paid, and the money arrives in parts. The amounts, the timing and the frequency all changed while we worked. In the final screens it’s ₹25,000 every 6 months or ₹50,000 every 12 months, for five years, repaid monthly."
      ]
    },
    {
      heading: "What I did",
      list: [
        "Took part in the workshop and the discussions that pinned down the concept",
        "Worked on both the UX and the UI from the agency side, alongside DMI’s product designers",
        "Designed the explainer screens and the application journey that follows",
        "Helped move DMI’s flat, dark look towards 3D illustrations, fuller colour and gradients"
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
      feeling: "stuck", when: "The workshop", tone: "low",
      question: "What was the biggest hurdle, and how did you get past it?",
      answer: [
        "In the beginning, it was very confusing what the client wanted. We knew there was an EMI idea inside a loan, but not what the product was or how anyone would explain it. The loan amounts and repayment details kept moving too.",
        "Talking it through with them in the workshop is what helped. It showed us that the app had two jobs. It had to explain a product nobody had seen before, and it had to let people sign up for it in the same journey."
      ]
    },
    {
      feeling: "curious", when: "The explainer", tone: "high",
      question: "Why are there three screens before the form?",
      answer: [
        "The application itself is fairly standard. The product wasn’t, so we put three explainer screens in front of it. They introduce the loan the first time you open it, and people who come back don’t have to sit through them again.",
        "We also meant them as a template, so DMI could introduce future loans the same way."
      ]
    },
    {
      feeling: "doubt", when: "2D to 3D", tone: "low",
      question: "Why did you drop the 2D version and go 3D?",
      answer: [
        "In phase one we explored 2D images. DMI’s app was flatter and darker then, and they wanted it to feel friendlier. We moved there gradually, with 3D illustrations, fuller colour, gradients and a little glassmorphism.",
        "CRED came up again and again as a reference. The product was already different from everyone else’s. The visuals had to make it feel modern, fresh and made for younger borrowers."
      ]
    },
    {
      feeling: "joy", when: "The feedback", tone: "high",
      question: "What was the happiest moment?",
      answer: [
        "Hearing that management were very impressed with the visuals, the animations and the product thinking. We had started with an idea that was hard to explain even to ourselves.",
        "It gave me confidence. If the client communication and the collaboration are good, you can take on an unclear brief and still do quality work."
      ]
    },
    {
      feeling: "brave", when: "The outcome", tone: "high",
      question: "What happened after you handed it over?",
      answer: [
        "The feedback was positive. As I remember it, management approved the idea and it may have reached beta testing. It was later shelved when the company’s priorities changed, so there are no launch numbers to share."
      ]
    },
    {
      feeling: "regret", when: "Looking back", tone: "high",
      question: "How did you feel when it was shelved?",
      answer: [
        "Now that I think about it, it wasn’t a bad thing. I still had questions about whether the product would work in the long run. We were there to give management a view on the idea, and we did that. Plans change, priorities change, and that’s totally fine. I had a lot of fun building this."
      ]
    }
  ]
};
