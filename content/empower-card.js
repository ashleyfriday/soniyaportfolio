/*
  Words and pictures for the Empower Credit Card case study.
  Everything stated as fact comes from the Figma screens.
  Anything in [square brackets] still needs an answer from Soniya.
*/

window.CASE_STUDY = {
  id: "empower-card",
  community: "r/casestudies",
  author: "u/soniya",
  authorInitial: "S",
  posted: "DMI Finance and RBL Bank",
  flair: "UX case study",

  title: "How we designed a card application that shows your limit halfway",
  summary:
    "The Empower Credit Card is from DMI Finance and RBL Bank, and applying for one means PAN, address, work, consent and a video KYC call. These screens show an eligible limit partway through, let people book the call for later, and bring them back to where they left off.",

  images: [
    // Slides with "video" are animations. "src" is the still shown before each one plays.
    { video: "images/empower-card/hero.mp4", src: "images/empower-card/hero.jpg", alt: "Animation that ends on a black Empower credit card on a purple stage beside the headline Unlock Opportunities, Swipe with Confidence", caption: "The card comes first" },
    { video: "images/empower-card/design-system.mp4", src: "images/empower-card/design-system.jpg", alt: "Animation that ends on a grid of panels with the Inter typeface, eight colours, a waving 3D character, six 3D icons, form controls and the black card", caption: "The design system: type, colours, 3D imagery and controls" },
    { video: "images/empower-card/benefits.mp4", src: "images/empower-card/benefits.jpg", alt: "Animation that ends on six dark cards on purple covering welcome, entertainment, milestone, reward points, fuel and other benefits", caption: "Six benefits, one card each" },
    { video: "images/empower-card/fee-and-steps.mp4", src: "images/empower-card/fee-and-steps.jpg", alt: "Animation that ends on a ₹499 fee banner above a list of four steps, with a 3D character presenting the card", caption: "The fee and the four steps, before you apply" },
    { video: "images/empower-card/form-error.mp4", src: "images/empower-card/form-error.jpg", alt: "Animation that ends on the first application step with mobile number, PAN and PIN code beside the black card", caption: "The first step of the form" },
    { video: "images/empower-card/credit-limit.mp4", src: "images/empower-card/credit-limit.jpg", alt: "Animation that ends on a congratulations screen with confetti, a ₹1,00,000 credit limit marked subject to further approval, and a 3D character holding the card", caption: "The credit limit, halfway through" },
    { video: "images/empower-card/video-kyc.mp4", src: "images/empower-card/video-kyc.jpg", alt: "Animation that ends on a 3D character waving at a phone beside a panel with three dates and a time slot", caption: "Picking a time for the video KYC call" },
    { video: "images/empower-card/otp.mp4", src: "images/empower-card/otp.jpg", alt: "Animation that ends on a dialog reading Let’s continue where you left off, with six filled one-time password boxes", caption: "One code to pick up where you left off" },
    { video: "images/empower-card/status.mp4", src: "images/empower-card/status.jpg", alt: "Animation that ends on eight 3D illustrations for approved, on hold, loading, not eligible, connection lost, error, timed out and expired link", caption: "A picture for every outcome" },
    { video: "images/empower-card/screens.mp4", src: "images/empower-card/screens.jpg", alt: "Animation that ends on a tilted wall of application screens in purple and black", caption: "The whole application, screen by screen" },
    { src: "images/empower-card/02.jpg", alt: "Six benefit cards covering welcome, entertainment, milestone, reward points, fuel surcharge and other benefits", caption: "Six groups of benefits, one card each" },
    { src: "images/empower-card/03.jpg", alt: "Fee banner showing ₹499 above a list of four application steps and an Apply Now button", caption: "The fee and the four steps, before you apply" },
    { src: "images/empower-card/04.jpg", alt: "First application step with mobile number, PAN and PIN code, and an error under the PAN field", caption: "Three details to start, with errors beside the field" },
    { src: "images/empower-card/05.jpg", alt: "Work step with employment status, monthly income and a Check Credit Limit button", caption: "Work and income, then check your limit" },
    { src: "images/empower-card/06.jpg", alt: "Congratulations screen showing a sample eligible credit limit of ₹1,00,000, subject to further approval", caption: "An eligible limit, with more steps still to go" },
    { src: "images/empower-card/07.jpg", alt: "Dialog offering instant video KYC, marked recommended, or scheduling it for later", caption: "Video KYC now, or later" },
    { src: "images/empower-card/08.jpg", alt: "Schedule video KYC screen with three dates and a time slot menu", caption: "Pick a date and a half-hour slot" },
    { src: "images/empower-card/09.jpg", alt: "Dialog over the landing page reading Let’s continue where you left off, with a one-time password field", caption: "Coming back: one OTP to carry on" }
  ],

  facts: [
    ["My role", "[Your role]"],
    ["Timeline", "[How long]"],
    ["Worked with", "[Who]"],
    ["Platform", "Desktop website"]
  ],

  body: [
    {
      heading: "The brief",
      text: [
        "The Empower Credit Card carries two names, DMI Finance and RBL Bank. The work covers a landing page that explains the card and an online application that ends with a decision.",
        "The form accepts salaried and self-employed people, students, retired people and home makers. [Who was the card mainly for, and what did DMI Finance and RBL Bank ask you to solve?]"
      ]
    },
    {
      heading: "The product",
      text: [
        "The landing page sets out the benefits, the ₹499 fee and the four steps. The application starts with a mobile number, PAN and PIN code, then asks for personal details, employment status and income.",
        "At that point RBL Bank works out an eligible credit limit, marked as subject to further approval. After it come family and employer details, consent, an OTP and a video KYC call on RBL Bank’s platform. The application is then reviewed, and approved or declined."
      ]
    },
    {
      heading: "What the design covers",
      list: [
        "A landing page with benefits, rewards, the fee and the steps",
        "A four-part progress bar, with a small card that moves along it",
        "An eligible limit shown before the family, employer and KYC steps",
        "Video KYC straight away, or booked by date and time slot",
        "A way back into an unfinished application with an OTP",
        "Screens for an invalid PAN, an area that isn’t served, a lost connection and a declined application"
      ]
    },
    {
      heading: "What happened",
      text: [
        "[What happened after you handed over the designs? Say whether the card application was built or released, and share any result or feedback you are allowed to mention.]"
      ]
    }
  ],

  comments: [
    {
      feeling: "curious", when: "", tone: "high",
      question: "Why show the credit limit before asking for employer details and KYC?",
      answer: [
        "[Whose idea was it to show the eligible limit at this point? Say what the order was before, if it changed, what RBL Bank needed first to work out a limit, and what you hoped people would feel when they saw it.]"
      ]
    },
    {
      feeling: "empathy", when: "", tone: "high",
      question: "What made you offer a way to book the video KYC for later?",
      answer: [
        "[Who did you picture not being ready for a video call? Say how you learned that, why instant KYC is still marked as recommended, and how the dates and half-hour slots were decided.]"
      ]
    },
    {
      feeling: "stuck", when: "", tone: "low",
      question: "How did you handle the moment people leave for RBL Bank’s platform?",
      answer: [
        "[What was hard about sending people from DMI Finance to RBL Bank in the middle of an application? Say what you could and couldn’t control, and how you arrived at the Hold on screen and its warning not to open other apps.]"
      ]
    },
    {
      feeling: "doubt", when: "", tone: "low",
      question: "You celebrate the limit with confetti, but the card can still be declined. Did that worry you?",
      answer: [
        "[Did you or the client question the confetti on a limit that is only subject to further approval? Say what you discussed, how you worded the declined screens, and what you would change now.]"
      ]
    },
    {
      feeling: "proud", when: "", tone: "high",
      question: "Which part of this long application are you happiest with?",
      answer: [
        "[Pick one screen or detail, such as the card moving along the progress bar, the 3D characters or the way back into an unfinished application. Say what it looked like at first, what you changed and why it matters to you.]"
      ]
    }
  ]
};
