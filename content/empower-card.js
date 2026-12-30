/*
  Words and pictures for the Empower Credit Card case study.
  Based on the Figma screens and Soniya's own account of the project.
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
    ["My role", "Landing page and application design"],
    ["Timeline", "[How long]"],
    ["Worked with", "[Who]"],
    ["Platform", "Desktop website"]
  ],

  body: [
    {
      heading: "The brief",
      text: [
        "The Empower Credit Card carries two names, DMI Finance and RBL Bank. The work had two parts: a campaign landing page that explains the card, and the full journey from applying to being approved or declined.",
        "It was my first landing page for DMI, and my first dark web design for them."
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
    }
  ],

  // Answers in [square brackets] are prompts for Soniya. Replace the whole bracket with your own words.
  comments: [
    {
      feeling: "proud", when: "", tone: "high",
      question: "Where did most of the design effort go?",
      answer: [
        "The application follows card and loan patterns people already know. Most of the work was in the details around them. We had long discussions about how to show progress, how to lay out each screen, which images to use and how playful the language should be."
      ]
    },
    {
      feeling: "stuck", when: "", tone: "low",
      question: "What took the most time?",
      answer: [
        "The words. The content was revised again and again, and each new version had to fit a layout that was already set. I kept going back to make the copy and the design work together."
      ]
    },
    {
      feeling: "brave", when: "", tone: "high",
      question: "What was new for you here?",
      answer: [
        "Two things at once. It was the first landing page I designed for DMI, and the first time I explored a dark look for them on the web."
      ]
    },
    {
      feeling: "regret", when: "", tone: "low",
      question: "What happened in the end?",
      answer: [
        "It never launched. Because of an RBI guideline, the partnership couldn’t go through, so the landing page and the application journey never went live."
      ]
    }
  ]
};
