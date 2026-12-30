/*
  EVERYTHING YOU NEED TO EDIT FOR THIS CASE STUDY LIVES IN THIS FILE.

  Based on the Figma screens and Soniya's own account of the project.
  Anything in [square brackets] still needs an answer from you.

  feeling  must match a character in characters.js
  tone     "high" or "low"; used by the "Sort by" menu
  answer   one string per paragraph; the first two lines show as the preview
*/

window.CASE_STUDY = {
  id: "lxme",
  community: "r/casestudies",
  author: "u/soniya",
  authorInitial: "S",
  posted: "LXME",
  flair: "UX case study",

  title: "How we designed a money app for women that starts with their goals",
  summary:
    "LXME is a mobile app where women can save, invest, borrow and learn about money in one place. The design asks what you are saving for before it asks you to invest, then keeps that goal in view with a coin that walks towards the finish.",

  images: [
    // Slides with "video" are animations. "src" is the still shown before each one plays.
    { video: "images/lxme/hero.mp4", src: "images/lxme/hero.jpg", alt: "Animation that ends on three phones on pink: the LXME home screen, an opening screen with a hand and coins, and a child education plan", caption: "Home, the opening screen and a plan" },
    { video: "images/lxme/design-system.mp4", src: "images/lxme/design-system.jpg", alt: "Animation that ends on a grid of panels with the Nunito Sans typeface, eight colours, an illustrated woman, line icons, buttons and the pink Dream Card", caption: "The design system: type, colours, illustration and controls" },
    { video: "images/lxme/onboarding.mp4", src: "images/lxme/onboarding.jpg", alt: "Animation that ends on four panels of illustrated women introducing investments, learning, instant loans and a women-only community", caption: "Four introductions, each with its own character" },
    { video: "images/lxme/goal-coin.mp4", src: "images/lxme/goal-coin.jpg", alt: "Animation that ends on a smiling coin with its arms up above a full green progress bar for Shravan’s College Fund", caption: "The coin that walks you to your goal" },
    { video: "images/lxme/loan.mp4", src: "images/lxme/loan.jpg", alt: "Animation that ends on Loan sliders at ₹80,000 and 48 months beside a Congratulations screen with the approved amount", caption: "Set the amount, then see the approval" },
    { video: "images/lxme/plans.mp4", src: "images/lxme/plans.jpg", alt: "Animation that ends on ten cards with round illustrations, including a money tree, a clay bank, gold bars and a rocket", caption: "Ten plans, ten illustrations" },
    { video: "images/lxme/charts.mp4", src: "images/lxme/charts.jpg", alt: "Animation that ends on five panels: a bar chart comparing returns, a half ring of fund types, a portfolio bar, a growth bar and a cost of living comparison", caption: "Returns, funds and future value" },
    { video: "images/lxme/dream-card.mp4", src: "images/lxme/dream-card.jpg", alt: "Animation that ends on the pink LXME Dream Card tilted on dark plum with coins and notes around it", caption: "The LXME Dream Card" },
    { video: "images/lxme/savings-goals.mp4", src: "images/lxme/savings-goals.jpg", alt: "Animation that ends on a large Travel goal card with Retirement, Child Education, Tax Savings and Custom Target around it", caption: "Pick what you’re saving for" },
    { video: "images/lxme/screens.mp4", src: "images/lxme/screens.jpg", alt: "Animation that ends on tilted columns of LXME app screens on purple", caption: "The app, screen by screen" },
    { src: "images/lxme/02.jpg", alt: "Three illustrated introduction screens about investing, learning before you invest, and a women-only community", caption: "A first hello: invest, learn, and talk about money" },
    { src: "images/lxme/03.jpg", alt: "Sign-up screens asking what you want to do and what you are saving for, then a message saying Fantastic, you’re in", caption: "Sign-up ends with your goals, and you can skip it" },
    { src: "images/lxme/04.jpg", alt: "The home screen for a new user, the same screen for someone with investments, and a tip from the Money Buddy helper", caption: "A home screen that changes with the person" },
    { src: "images/lxme/05.jpg", alt: "The My Goals tab, a college fund at 55 percent with a walking coin, and the same fund complete with a cheering coin", caption: "A coin that walks to your goal, then celebrates" },
    { src: "images/lxme/06.jpg", alt: "A tip of the day pop-up with a smiling light bulb, and two layouts introducing the LXME Dream Card", caption: "Pop-ups: a tip of the day, and two ways to show a card" },
    { src: "images/lxme/07.jpg", alt: "Loan screens: sliders for amount and tenure, a failed PAN check with a Try again button, and an approved loan", caption: "A loan in four steps, including when a check fails" },
    { src: "images/lxme/08.jpg", alt: "Three versions of the home screen, each placing the Scan and pay action in a different spot", caption: "December 2024: three places to put Scan & pay" }
  ],

  facts: [
    ["My role", "UI, with UX support"],
    ["Timeline", "[How long]"],
    ["Worked with", "[Who]"],
    ["Platform", "Mobile app"]
  ],

  body: [
    {
      heading: "The brief",
      text: [
        "LXME already had an app, and this was a redesign. It had to bring learning about money, a community and financial products together: a savings account, mutual fund plans, gold, personal loans and a prepaid card.",
        "The direction shifted as we went. LXME wanted to reach women, including in India’s smaller cities and towns, without the app feeling closed to everyone else or pink from top to bottom."
      ]
    },
    {
      heading: "The product",
      text: [
        "The last step of sign-up asks what you want to do with your money and what you are saving for. Those goals come back inside the app as cards with a name, a picture and a target, such as a trip or a college fund.",
        "The home screen changes with the person. Someone new is invited to open a savings account. Someone who already invests sees their portfolio first. A helper called Money Buddy sits in the corner with tips and ways to get in touch."
      ]
    }
  ],

  // Answers in [square brackets] are prompts for Soniya. Replace the whole bracket with your own words.
  comments: [
    {
      feeling: "doubt", when: "", tone: "low",
      question: "It’s an app for women, and it’s very pink. Did you ever question that?",
      answer: [
        "We did, and so did LXME. The logo is pink, so we couldn’t ignore it. We kept the link through a gradient that goes from blue to pink, and brought in other colours around it.",
        "The illustrations helped too. The women in them wear different kinds of clothes and feel drawn by hand. We wanted them to be relatable."
      ]
    },
    {
      feeling: "curious", when: "", tone: "high",
      question: "Should a money app be clear or playful?",
      answer: [
        "We debated this a lot. We explored pictures of things growing and filling up, rewards, scratch cards, nudges, profiles and community features. Some of them came in late. This is an app about money, so being fun couldn’t come at the cost of being clear."
      ]
    },
    {
      feeling: "brave", when: "", tone: "high",
      question: "Was there anything you said no to?",
      answer: [
        "Yes. When someone wants to stop a SIP, their monthly investment, the app should let them. Ideas came up like hiding the option to delete it, or using copy that makes you feel guilty for leaving.",
        "As a team, we pushed back on those. To us they were dark patterns, and this is people’s own money."
      ]
    },
    {
      feeling: "panic", when: "", tone: "low",
      question: "What was hardest about keeping the work on track?",
      answer: [
        "Questions we thought were settled in the wireframes came back once the visual design was done. By then a small change touches many screens. My role was mostly UI, but this is where I helped with the UX as well."
      ]
    },
    {
      feeling: "regret", when: "", tone: "low",
      question: "What happened in the end?",
      answer: [
        "It launched. The brief kept moving, and I think that limited how far the final design could go. It still stretched me, both as a designer and in working things out with a client."
      ]
    }
  ]
};
