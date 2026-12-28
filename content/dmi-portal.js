/*
  EVERYTHING YOU NEED TO EDIT FOR THIS CASE STUDY LIVES IN THIS FILE.

  The post is based only on the Easy Access Portal screens in Figma.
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
    ["My role", "[Your role]"],
    ["Timeline", "[How long]"],
    ["Worked with", "[Who]"],
    ["Platform", "Web portal, desktop and mobile"]
  ],

  body: [
    {
      heading: "The brief",
      text: [
        "The Easy Access Portal is a DMI Finance website for dealers who are Samsung Finance+ business partners. From the screens, these are shops whose customers buy phones on a DMI loan.",
        "The portal covers two needs. Dealers can look after their customers’ loans, and they can get finance for their own invoices. [What did DMI Finance ask for, and what were dealers using before this?]"
      ]
    },
    {
      heading: "The product",
      text: [
        "A dealer signs in with a password or an OTP and picks My Customer or My Business. On the customer side, they search for a loan, check its status, take a payment or send a payment link. If the customer’s phone is locked, they can unlock it for 48 hours, once.",
        "On the business side, a dealer applies for a credit line in four stages: basic information, offer approval, KYC and loan documents. Once it’s set up, a dashboard shows the limit and the dues. The dealer can request an advance, confirm it with an OTP and wait for the lender’s approval."
      ]
    },
    {
      heading: "What the design covers",
      list: [
        "Sign-in, and a home screen that splits customer work from the dealer’s own business",
        "Customer search and a loan page with payments, auto-debit and device unlock",
        "A credit line application, from company details to the e-mandate and loan agreement",
        "A dashboard for the limit and invoices, with ways to request an advance and pay dues",
        "The harder moments: a rejected application and a used-up monthly limit",
        "Phone versions of the application and the credit line dashboard"
      ]
    },
    {
      heading: "What happened",
      text: [
        "[What happened after you handed over the designs? Say whether the portal was built, who used it, and anything you heard back from DMI Finance or the dealers.]"
      ]
    }
  ],

  // Each answer is a prompt for you. Replace the whole bracket with your own words.
  comments: [
    {
      feeling: "curious", when: "", tone: "high",
      question: "Why put a dealer’s customers and their own credit line in the same portal?",
      answer: [
        "[Whose idea was it to join the two? Explain how you arrived at the My Customer and My Business cards on the home screen, and any other structure you tried first.]"
      ]
    },
    {
      feeling: "empathy", when: "", tone: "high",
      question: "What is happening in the shop when a dealer needs the 48-hour unlock?",
      answer: [
        "[Describe the situation you were designing for: a customer with a locked phone and a dealer at the counter. Say how you learned about it, and why the unlock works only once.]"
      ]
    },
    {
      feeling: "stuck", when: "", tone: "low",
      question: "The application asks for company, GST, bank and KYC details. How did you keep it manageable?",
      answer: [
        "[What was the hardest part of this flow to organise? Explain how you settled on four stages with a checklist inside, and which steps DMI Finance said could not be removed.]"
      ]
    },
    {
      feeling: "doubt", when: "", tone: "low",
      question: "Do dealers understand when the interest-free period ends and interest starts?",
      answer: [
        "[The yellow banner explains this with a 2nd January example. Say who wrote it, whether anyone tested it with dealers, and what you would change about it now.]"
      ]
    },
    {
      feeling: "proud", when: "", tone: "high",
      question: "Which screen would you show first in an interview, and why?",
      answer: [
        "[Pick one screen, such as the customer loan page or the credit line dashboard. Explain the decision in it that was yours and what it makes easier for the dealer.]"
      ]
    }
  ]
};
