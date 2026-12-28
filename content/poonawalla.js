/*
  EVERYTHING YOU NEED TO EDIT FOR THIS CASE STUDY LIVES IN THIS FILE.

  The post is based only on the Poonawalla Fincorp screens in Figma.
  Anything in [square brackets] still needs an answer from you.

  feeling  must match a character in characters.js
  tone     "high" or "low"; used by the "Sort by" menu
  answer   one string per paragraph; the first two lines show as the preview
*/

window.CASE_STUDY = {
  id: "poonawalla",
  kind: "poc",
  community: "r/casestudies",
  author: "u/soniya",
  authorInitial: "S",
  posted: "Poonawalla Fincorp",
  flair: "POC",

  title: "How we put a five-minute clock at the front of a loan website",
  summary:
    "This POC shows a homepage and a personal loan page for Poonawalla Fincorp, on desktop and phone. Coins, a flip clock and big sliders help explain how fast a loan could be and what it might cost each month.",

  images: [
    // Slides with "video" are animations. "src" is the still shown before each one plays.
    { video: "images/poonawalla/hero.mp4", src: "images/poonawalla/hero.jpg", alt: "Animation that ends on the Poonawalla Fincorp homepage in a browser, with stacks of green coins and a flip clock reading 05:00", caption: "Five minutes, counted on a flip clock" },
    { video: "images/poonawalla/design-system.mp4", src: "images/poonawalla/design-system.jpg", alt: "Animation that ends on a grid of panels with the Be Vietnam typeface, eight colours, three drawn coins, six icons, a thick slider and an offer card", caption: "The design system: type, colours, coins and controls" },
    { video: "images/poonawalla/calculator.mp4", src: "images/poonawalla/calculator.jpg", alt: "Animation that ends on a lilac loan calculator with three dark sliders and a drawn phone showing a pie chart and a monthly EMI of ₹12,671", caption: "A loan calculator with three thick sliders" },
    { video: "images/poonawalla/drawn-hands.mp4", src: "images/poonawalla/drawn-hands.jpg", alt: "Animation that ends on two drawings of a hand holding a phone: one shows a Personal Loan card, the other a code to download the app", caption: "Drawn hands, holding the loan and the app" },
    { video: "images/poonawalla/dreams.mp4", src: "images/poonawalla/dreams.jpg", alt: "Animation that ends on three cards with drawings of a coconut and sun, a diamond ring and a paint roller", caption: "A trip, a wedding and a fresh coat of paint" },
    { video: "images/poonawalla/four-steps.mp4", src: "images/poonawalla/four-steps.jpg", alt: "Animation that ends on four numbered loan steps with the last one open, beside a drawn phone saying ₹30,00,000 has reached your account", caption: "A loan in four steps" },
    { video: "images/poonawalla/benefits.mp4", src: "images/poonawalla/benefits.jpg", alt: "Animation that ends on six coloured tiles with a stopwatch, a screen, a percent coin, crossed-out cash, a briefcase and an open hand", caption: "Six reasons, six drawings" },
    { video: "images/poonawalla/score-and-offers.mp4", src: "images/poonawalla/score-and-offers.jpg", alt: "Animation that ends on three panels: a hand-drawn 800 over 900 score marked Excellent, a row of customer types, and a phone with a pre-approved ₹1,00,000 loan", caption: "Scores, customers and a pre-approved offer" },
    { video: "images/poonawalla/desktop-to-mobile.mp4", src: "images/poonawalla/desktop-to-mobile.jpg", alt: "Animation that ends on the personal loan page in a browser window with the same page on a phone in front", caption: "The loan page on desktop and phone" },
    { src: "images/poonawalla/02.jpg", alt: "Two drawings of a hand holding a phone: one shows a Personal Loan card with Apply Now, the other a code to scan to download the app", caption: "The same drawn hand holds up a loan, then the app" },
    { src: "images/poonawalla/03.jpg", alt: "Lilac calculator card with tabs for six loan types, three thick sliders for amount, duration and interest, and a drawn phone showing a pie chart and the monthly EMI", caption: "Three sliders, and one monthly figure" },
    { src: "images/poonawalla/04.jpg", alt: "Personal loan page on desktop and phone, with a monthly EMI figure and sliders inside a drawn phone at the top", caption: "The personal loan page opens with a calculator" },
    { src: "images/poonawalla/05.jpg", alt: "Three cards under the heading Backing your dreams, whatever they may be: a coconut for a solo trip, a ring for a wedding and a paint roller for a home makeover", caption: "Reasons to borrow: a trip, a wedding, a fresh coat of paint" },
    { src: "images/poonawalla/06.jpg", alt: "Four numbered steps for a personal loan with the last one open, next to a drawn phone saying the amount has reached your account", caption: "Four steps, ending with the money arriving" },
    { src: "images/poonawalla/07.jpg", alt: "Three phones: the homepage with coins and clock, a pre-approved offer in a navy speech bubble, and the last step of the loan explainer", caption: "The same ideas, stacked for a phone" }
  ],

  facts: [
    ["My role", "[Your role]"],
    ["Timeline", "[How long]"],
    ["Worked with", "[Who]"],
    ["Platform", "Website, desktop and mobile"]
  ],

  body: [
    {
      heading: "The idea",
      text: [
        "The POC takes two pages of a loan website, the homepage and the personal loan page, and builds both around speed. The first thing you read is “Get instant funds in less than 5 mins”.",
        "[Who asked for this POC, and what did they want to see? Was it for a pitch, and were you given the five-minute message or did you choose it?]"
      ]
    },
    {
      heading: "The design",
      text: [
        "Most of the pictures are simple, flat drawings. Rupee coins and outlined phones turn up on both pages, so the two feel related. Soft blue, lilac and green cards separate one section from the next, and the main buttons stay dark throughout.",
        "The calculators use thick, dark sliders with the value written inside. The answer sits in a drawn phone, with the monthly EMI as the largest number.",
        "On a phone, the cards stack or turn into sets you swipe through, and the long footer folds into short menus."
      ]
    },
    {
      heading: "What the POC covers",
      list: [
        "A homepage that introduces six types of loan",
        "Loan calculators, with a tab for each type",
        "A credit score check and pre-approved offers",
        "A personal loan page with its own calculator, four-step explainer and common questions",
        "Ways to apply on WhatsApp or ask for a call back",
        "Phone versions of both pages"
      ]
    },
    {
      heading: "What happened",
      text: [
        "[Did the client go ahead after seeing this POC? Say what they thought of it, and whether any part of it was used.]"
      ]
    }
  ],

  // Each answer is a prompt for Soniya. Replace the whole bracket with your own words.
  comments: [
    {
      feeling: "curious", when: "", tone: "high",
      question: "Why a flip clock and a pile of coins? What else did you try for that first screen?",
      answer: [
        "[Tell the story of the homepage picture. Say where the clock idea came from, what other ideas you sketched, and why this one won. Mention who drew it if it wasn’t you.]"
      ]
    },
    {
      feeling: "doubt", when: "", tone: "low",
      question: "“Your fairytale wedding”, then Apply Now. Did it worry you to make borrowing look this cheerful?",
      answer: [
        "[Say how you felt about the wedding, solo trip and home makeover cards. Explain how you weighed a friendly tone against being clear about the cost of a loan, and what you would add or change today.]"
      ]
    },
    {
      feeling: "stuck", when: "", tone: "low",
      question: "One slider has to go from ₹5 lakh to ₹5 crore. How would someone pick an exact amount with a thumb?",
      answer: [
        "[Explain how the sliders were meant to work: whether you can also type a number, how big each step is, and what the arrows on the handle do. Say if you tested it on a phone, and what you would fix if you didn’t.]"
      ]
    },
    {
      feeling: "empathy", when: "", tone: "high",
      question: "Who did you picture filling this in: a doctor, a small business owner, someone on a salary?",
      answer: [
        "[The homepage names salaried people, small businesses, doctors, chartered accountants and more. Say who you designed for first, what you knew about them and how you knew it. If you worked from assumptions, say which ones.]"
      ]
    },
    {
      feeling: "brave", when: "", tone: "high",
      question: "Tumbling coins, cartoon hands and a coconut, for a lender. How did you make the case for that?",
      answer: [
        "[Describe how you explained this playful style to your team or the client. Say what the first reaction was, what you had to tone down, and which playful detail you were determined to keep.]"
      ]
    }
  ]
};
