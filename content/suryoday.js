/*
  EVERYTHING YOU NEED TO EDIT FOR THIS CASE STUDY LIVES IN THIS FILE.

  The post is based only on the Suryoday Small Finance Bank screen in Figma.
  Anything in [square brackets] still needs an answer from you.

  feeling  must match a character in characters.js
  tone     "high" or "low"; used by the "Sort by" menu
  answer   one string per paragraph; the first two lines show as the preview
*/

window.CASE_STUDY = {
  id: "suryoday",
  kind: "poc",
  community: "r/casestudies",
  author: "u/soniya",
  authorInitial: "S",
  posted: "Suryoday Small Finance Bank",
  flair: "POC",

  title: "How we put a shopkeeper and a rickshaw driver on a bank’s homepage",
  summary:
    "This is a homepage idea for Suryoday Small Finance Bank, whose logo calls it “A bank of smiles”. It uses bright orange, very large words and hand-drawn lines around smiling people to make banking feel friendly.",

  images: [
    // Slides with "video" are animations. "src" is the still shown before each one plays.
    { video: "images/suryoday/hero.mp4", src: "images/suryoday/hero.jpg", alt: "Animation that ends on a smiling woman in glasses on bright orange beside the words Where banking begins with a smile", caption: "It starts with a smile" },
    { video: "images/suryoday/design-system.mp4", src: "images/suryoday/design-system.jpg", alt: "Animation that ends on a grid of panels with the Work Sans typeface, eight colours, a circled portrait, line drawings, buttons and a round award badge", caption: "The design system: type, colours, drawings and controls" },
    { video: "images/suryoday/savings.mp4", src: "images/suryoday/savings.jpg", alt: "Animation that ends on a man and a boy with a green piggy bank inside a hand-drawn circle, next to a large orange 7.0% and a list of benefits", caption: "The interest rate, as large as it gets" },
    { video: "images/suryoday/anytime-anywhere.mp4", src: "images/suryoday/anytime-anywhere.jpg", alt: "Animation that ends on the words anytime anywhere in huge orange letters around a woman using her phone, above a security banner with an award badge", caption: "Letters big enough to stand in" },
    { video: "images/suryoday/community.mp4", src: "images/suryoday/community.jpg", alt: "Animation that ends on three white cards on orange showing a shopkeeper, a rickshaw driver and a school teacher in hand-drawn frames", caption: "The people who help their neighbours bank" },
    { video: "images/suryoday/mobile-app.mp4", src: "images/suryoday/mobile-app.jpg", alt: "Animation that ends on a hand holding a phone with the Suryoday logo in front of an orange circle on deep blue, with app store buttons and a QR code", caption: "The app, in hand" },
    { video: "images/suryoday/questions.mp4", src: "images/suryoday/questions.jpg", alt: "Animation that ends on a page headed Answers to common questions, with four topic tabs, one open answer and three closed questions", caption: "Common questions, one answer at a time" },
    { src: "images/suryoday/02.jpg", alt: "The savings account section: a man and a boy with a green piggy bank inside a hand-drawn circle, next to a large orange interest rate and a list of benefits", caption: "Tabs for four products, with the savings rate made huge" },
    { src: "images/suryoday/03.jpg", alt: "The words anytime anywhere in huge orange letters behind a woman using her phone, with a security message and an award badge below", caption: "Net banking, the app and security in one view" },
    { src: "images/suryoday/04.jpg", alt: "The community banking section: photos of a shopkeeper, a rickshaw driver and a school teacher in hand-drawn frames, each with the help they offer", caption: "Banking help from people in the community" },
    { src: "images/suryoday/05.jpg", alt: "A deep blue band for the Suryoday mobile app, with a hand holding a phone, app store buttons and a QR code", caption: "The mobile app gets its own band of blue" },
    { src: "images/suryoday/06.jpg", alt: "The questions section: four topic tabs, one open answer with a This was helpful button, and three closed questions", caption: "Common questions, with a way to say an answer helped" }
  ],

  facts: [
    ["My role", "[Your role]"],
    ["Timeline", "[How long]"],
    ["Worked with", "[Who]"],
    ["Platform", "Website homepage, desktop"]
  ],

  body: [
    {
      heading: "The idea",
      text: [
        "The POC is one long homepage. It starts with a welcome and a savings account, then moves through products, digital banking, community help, customer stories, the app and common questions.",
        "[Who asked for this POC, and what did they want to see? Say what the bank’s website was like at the time, and what you wanted this page to change.]"
      ]
    },
    {
      heading: "The design",
      text: [
        "Each section is built around a few words or a number in heavy orange type. Smaller navy text sits beside it and finishes the sentence. Deep blue is kept mostly for buttons and for the two solid panels.",
        "Loose, hand-drawn lines run through the page. They circle the photos, frame the community portraits and underline the selected tab. In some places the people overlap the lettering, so words and photos feel like one picture."
      ]
    },
    {
      heading: "What the POC covers",
      list: [
        "A welcome banner with one main button, to open a savings account",
        "Tabs for savings accounts, fixed deposits, loans and cards",
        "Ways into net banking and the mobile app, including QR codes",
        "Three community helpers, each with a job, a place and a service",
        "Branch and ATM numbers, and a customer story with a video button",
        "Questions and answers sorted by topic"
      ]
    },
    {
      heading: "What happened",
      text: [
        "[Did the client go ahead with this idea? Say what they thought of it, and whether any part of it was used.]"
      ]
    }
  ],

  // Each answer is a prompt for Soniya. Replace the whole bracket with your own words.
  comments: [
    {
      feeling: "brave", when: "", tone: "high",
      question: "“anytime anywhere” is enormous for a bank. How did you know it wasn’t too much?",
      answer: [
        "[Explain how you chose the size of the orange type. Say what smaller versions looked like, who was nervous about it, and what made you keep it this big.]"
      ]
    },
    {
      feeling: "curious", when: "", tone: "high",
      question: "Where did the hand-drawn lines come from?",
      answer: [
        "[Tell the story of the scribbles around the photos and under the tabs. Say what gave you the idea, who drew them, and how you decided where to use them and where to leave them out.]"
      ]
    },
    {
      feeling: "empathy", when: "", tone: "high",
      question: "A rickshaw driver who helps with cash withdrawals. Is that a real service, or your idea?",
      answer: [
        "[Say whether the community helpers came from the bank or from you. Explain what you knew about people who rely on someone local for banking, and which details on the three cards are placeholders.]"
      ]
    },
    {
      feeling: "doubt", when: "", tone: "low",
      question: "White and navy text on bright orange: did you check that everyone could read it?",
      answer: [
        "[Say whether you tested the contrast in the banner, especially the small line about deposit rates and the Login With Net Banking button. If you didn’t, say what you would change now.]"
      ]
    },
    {
      feeling: "regret", when: "", tone: "low",
      question: "The phone in the app section only shows a logo. What would you put on that screen now?",
      answer: [
        "[Explain why the phone shows only the logo. Was it time, missing app screens or a choice? Then name the one app screen you would show there today, and why.]"
      ]
    }
  ]
};
