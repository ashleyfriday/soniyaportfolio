/*
  EVERYTHING YOU NEED TO EDIT FOR THIS CASE STUDY LIVES IN THIS FILE.

  Based on the Figma screens and Soniya's own account of the project.
  Anything in [square brackets] still needs an answer from you.
  Amounts, names and dates inside the screens are sample data.

  feeling  must match a character in characters.js
  tone     "high" or "low"; used by the "Sort by" menu
  answer   one string per paragraph; the first two lines show as the preview
*/

window.CASE_STUDY = {
  id: "dmi-portal",
  community: "r/casestudies",
  author: "u/soniya",
  authorInitial: "S",
  posted: "DMI Finance",
  flair: "UX case study",

  title: "How we designed one portal for dealers to help customers and borrow too",
  summary:
    "DMI Finance’s Easy Access Portal lets Samsung Finance+ dealers look up the loans their customers have taken. The same portal also lets a dealer apply for a credit line for their own business, draw money from it and pay it back.",

  images: [
    // Slides with "video" are animations. "src" is the still shown before each one plays.
    { video: "images/dmi-portal/hero.mp4", src: "images/dmi-portal/hero.jpg", alt: "Animation that ends on portal home screen with My Customer and My Business cards and a cursor on the Enter button", caption: "One home, two jobs: My Customer and My Business" },
    { video: "images/dmi-portal/design-system.mp4", src: "images/dmi-portal/design-system.jpg", alt: "Animation that ends on a grid of panels with the Roboto typeface, eight colours, a 3D character, icons, buttons and status tags", caption: "The design system: type, colours, icons and controls" },
    { video: "images/dmi-portal/charts.mp4", src: "images/dmi-portal/charts.jpg", alt: "Animation that ends on three panels: a credit limit gauge, a gauge of the amount paid and a ring chart of dues", caption: "Limit, loan and dues at a glance" },
    { video: "images/dmi-portal/customer-search.mp4", src: "images/dmi-portal/customer-search.jpg", alt: "Animation that ends on a customer’s loan page with amount paid, auto-debit status and buttons to unlock a device or take a payment", caption: "A customer’s loan, on one page" },
    { video: "images/dmi-portal/credit-offer.mp4", src: "images/dmi-portal/credit-offer.jpg", alt: "Animation that ends on an offer of a credit limit of up to ₹40 lakhs beside a 3D bundle of notes and coins", caption: "An offer for the dealer’s own business" },
    { video: "images/dmi-portal/checklist.mp4", src: "images/dmi-portal/checklist.jpg", alt: "Animation that ends on a Basic Information checklist with five steps ticked, beside a 3D character", caption: "The application, ticked off step by step" },
    { video: "images/dmi-portal/trade-advance.mp4", src: "images/dmi-portal/trade-advance.jpg", alt: "Animation that ends on a pop-up with a 3D thumbs up reading Sent for lender approval", caption: "A trade advance, sent for approval" },
    { video: "images/dmi-portal/illustrations.mp4", src: "images/dmi-portal/illustrations.jpg", alt: "Animation that ends on six 3D illustrations: a man on a beanbag, a wallet, a thumbs up, a bell, a fingerprint lock and clapping hands", caption: "The 3D illustrations" },
    { video: "images/dmi-portal/desktop-to-mobile.mp4", src: "images/dmi-portal/desktop-to-mobile.jpg", alt: "Animation that ends on the credit line dashboard in a browser window, with the phone version in front", caption: "The same dashboard on desktop and phone" },
    { video: "images/dmi-portal/screens.mp4", src: "images/dmi-portal/screens.jpg", alt: "Animation that ends on tilted columns of desktop and phone portal screens on dark blue", caption: "The portal, screen by screen" },
    { src: "images/dmi-portal/02.jpg", alt: "A customer’s loan page with amount paid, auto-debit status, payment buttons and a temporary device unlock", caption: "A customer’s loan, and what the dealer can do about it" },
    { src: "images/dmi-portal/03.jpg", alt: "Pop-up offering the dealer a credit limit of up to ₹40 lakhs for invoice financing", caption: "An offer for the dealer’s own business" },
    { src: "images/dmi-portal/04.jpg", alt: "Basic Information checklist on desktop with three steps done, and on a phone at the first step", caption: "The application as a checklist, on desktop and phone" },
    { src: "images/dmi-portal/05.jpg", alt: "Eligible credit limit with validity, interest rate and processing fees", caption: "The limit, with the rate and fees next to it" },
    { src: "images/dmi-portal/06.jpg", alt: "Personal KYC screen with a choice of DigiLocker or uploading an Aadhaar XML file", caption: "Two ways to complete personal KYC" },
    { src: "images/dmi-portal/07.jpg", alt: "Credit line dashboard on desktop and phone, showing the limit, dues and recent invoices", caption: "What’s left, what’s owed and every recent invoice" },
    { src: "images/dmi-portal/08.jpg", alt: "Key Fact Sheet listing the loan amount and charges, with a terms checkbox and a Submit button", caption: "The key facts before a request is submitted" },
    { src: "images/dmi-portal/09.jpg", alt: "Pay Dues pop-up with principal, interest, charges and the total to pay", caption: "Paying it back, line by line" }
  ],

  facts: [
    ["My role", "Portal design, including both dashboards"],
    ["Timeline", "[How long]"],
    ["Worked with", "[Who]"],
    ["Platform", "Web portal, desktop and mobile"]
  ],

  body: [
    {
      heading: "The brief",
      text: [
        "The Easy Access Portal is a B2B website for the dealers who help customers buy products on a DMI Finance loan. Samsung stores are one example. Their staff can see customers and loans and help with payments, while DMI keeps an overview of its partners and their loans.",
        "The deadline was tight, and the first handoff was short and hard to follow. What it imagined was simple: sign in, then pick a profile."
      ]
    },
    {
      heading: "The product",
      text: [
        "That choice of profile grew into two dashboards, My Customer and My Business. On the customer side, dealers search for a loan, check its status, take a payment, send a payment link or see whether auto-debit is on. If the customer’s phone is locked, they can unlock it for 48 hours, once.",
        "On the business side, a dealer applies for a credit line in four stages: basic information, offer approval, KYC and loan documents. Once it’s set up, a dashboard shows the limit and the dues. The dealer can request an advance, confirm it with an OTP and wait for the lender’s approval."
      ]
    }
  ],

  // Answers in [square brackets] are prompts for you. Replace the whole bracket with your own words.
  comments: [
    {
      feeling: "proud", when: "", tone: "high",
      question: "Which part of this portal are you proudest of?",
      answer: [
        "The two dashboards. The idea at the start was only a profile selection, a step you pass through. I turned it into My Business and My Customer, each with its own dashboard.",
        "Looking after a customer’s loan and running your own credit line are different jobs. Each one now opens on the information it needs."
      ]
    },
    {
      feeling: "stuck", when: "", tone: "low",
      question: "What made this one hard to start?",
      answer: [
        "The handoff. It was brief and difficult to understand, and the deadline was tight. Before we could design much, we had to work out what the portal was really for."
      ]
    },
    {
      feeling: "curious", when: "", tone: "high",
      question: "DMI’s consumer app is dark. Why is this portal light?",
      answer: [
        "There is a lot of information on these pages. A lighter theme made the dense screens easier to read.",
        "We kept a few 3D elements so it still feels related to DMI’s consumer app, but we held back on them."
      ]
    }
  ]
};
