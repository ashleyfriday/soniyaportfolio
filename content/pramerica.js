/*
  EVERYTHING YOU NEED TO EDIT FOR THIS CASE STUDY LIVES IN THIS FILE.

  The post is based only on the Pramerica screens in Figma.
  Anything in [square brackets] still needs an answer from you.

  feeling  must match a character in characters.js
  tone     "high" or "low"; used by the "Sort by" menu
  answer   one string per paragraph; the first two lines show as the preview
*/

window.CASE_STUDY = {
  id: "pramerica",
  kind: "poc",
  community: "r/casestudies",
  author: "u/soniya",
  authorInitial: "S",
  posted: "Pramerica",
  flair: "POC",

  title: "How we gave life insurance a score you can raise",
  summary:
    "This proof of concept imagines an online account for Pramerica’s life insurance customers. It puts a Protection Score, policies due for renewal and a named person to ask for help on one dashboard.",

  images: [
    // Slides with "video" are animations. "src" is the still shown before each one plays.
    { video: "images/pramerica/hero.mp4", src: "images/pramerica/hero.jpg", alt: "Animation that ends on the Pramerica customer dashboard with a navy menu, a Protection Score dial at 35%, two policy cards and two banners", caption: "The dashboard, with the score near the top" },
    { video: "images/pramerica/design-system.mp4", src: "images/pramerica/design-system.jpg", alt: "Animation that ends on a grid of panels with the Inter typeface, eight colours, an umbrella photo, six icons, buttons and the score dial", caption: "The design system: type, colours, icons and controls" },
    { video: "images/pramerica/protection-score.mp4", src: "images/pramerica/protection-score.jpg", alt: "Animation that ends on a large score dial at 35% beside two suggestions marked with rises of 15% and 11%, and a profile bar at 70%", caption: "A Protection Score, and what would raise it" },
    { video: "images/pramerica/policy-cards.mp4", src: "images/pramerica/policy-cards.jpg", alt: "Animation that ends on a Savings Plan card for ₹8,900 a year with a red Expiring in 5 days warning, in front of a second card", caption: "The urgent renewal comes first" },
    { video: "images/pramerica/payment.mp4", src: "images/pramerica/payment.jpg", alt: "Animation that ends on Policy details with a Proceed to Pay button, a list of recommendations with one ticked, and Paytm and HDFC offers", caption: "From a policy to paying for it" },
    { video: "images/pramerica/relationship-manager.mp4", src: "images/pramerica/relationship-manager.jpg", alt: "Animation that ends on a portrait of relationship manager Anup Kumar with a help message and WhatsApp, chat and video buttons", caption: "A named person to ask" },
    { video: "images/pramerica/banners.mp4", src: "images/pramerica/banners.jpg", alt: "Animation that ends on a yellow banner with umbrellas, a DigiLocker banner with a hand holding a phone, and a navy banner with a man pointing", caption: "More cover, DigiLocker and one account" },
    { src: "images/pramerica/02.jpg", alt: "Close-up of a profile bar at 70%, a Protection Score dial at 35%, and two suggestions marked with rises of 15% and 11%", caption: "A Protection Score, and what would raise it" },
    { src: "images/pramerica/03.jpg", alt: "Two policy cards with premium, term and renewal date, one with a red warning that reads Expiring in 5 days", caption: "Two renewals, with the urgent one in red" },
    { src: "images/pramerica/04.jpg", alt: "One policy’s page with its dates, sum assured and nominee, a Proceed to Pay button, optional extras and payment offers", caption: "One policy, from its details to payment" },
    { src: "images/pramerica/05.jpg", alt: "Three banners: a relationship manager with WhatsApp, chat and video icons, a DigiLocker link, and an offer to increase cover", caption: "A person to ask, a DigiLocker link and an offer of more cover" }
  ],

  facts: [
    ["My role", "[Your role]"],
    ["Timeline", "[How long]"],
    ["Worked with", "[Who]"],
    ["Platform", "Website, desktop screens"]
  ],

  body: [
    {
      heading: "The idea",
      text: [
        "The POC shows what a customer could see after logging in to Pramerica. There are two screens: a dashboard for the whole account, and a page for one policy where you can check the details and pay.",
        "[Who asked for this POC, and what did they want to see? Was it for a pitch, and what did Pramerica’s customers use at the time?]"
      ]
    },
    {
      heading: "The design",
      text: [
        "The dashboard opens with a dial. The sample customer’s Protection Score is 35%, and the cards beside it suggest adding money to the current plan, each with the rise it would bring.",
        "Each policy card keeps to the premium, the term and the renewal date, with Renew Now in the corner. When a renewal is close, a red warning appears under the date, and it shows again on the policy’s own page.",
        "Help has a name and a face. A navy banner on both screens introduces the customer’s relationship manager, with icons for WhatsApp, chat and video."
      ]
    },
    {
      heading: "What the POC covers",
      list: [
        "A dashboard with profile progress and a Protection Score",
        "Policy cards with renewal dates, a download link and a renew button",
        "A policy page with dates, sum assured, nominee and payment",
        "Optional extras and payment offers next to the policy details",
        "A relationship manager to contact",
        "A prompt to link the policy to DigiLocker"
      ]
    },
    {
      heading: "What happened",
      text: [
        "[Did Pramerica go ahead with this idea? Say what happened after you shared the POC, and anything you can tell us about the response.]"
      ]
    }
  ],

  // Each answer is a prompt for Soniya. Replace the whole bracket with your own words.
  comments: [
    {
      feeling: "curious", when: "", tone: "high",
      question: "Where did the Protection Score come from, and what does 35% actually measure?",
      answer: [
        "[Say whose idea the score was and what you imagined going into it, such as cover, income or family. Explain how a customer would find that out, and whether the 15% and 11% rises came from a real calculation or were sample numbers.]"
      ]
    },
    {
      feeling: "doubt", when: "", tone: "low",
      question: "Both ways to raise the score involve paying more. Is it advice or a sales pitch?",
      answer: [
        "[Give your honest view. Explain why the first two suggestions are both about adding money, what you planned for the other slides in that carousel, and what you would change so that customers trust the score.]"
      ]
    },
    {
      feeling: "panic", when: "", tone: "low",
      question: "“Expiring in 5 days” in red is a scary thing to read about life insurance. How did you judge the tone?",
      answer: [
        "[Describe how you chose the word “Expiring”, the red, and the point at which a calm “due in 18 days” turns into a warning. Mention other versions you tried, and what the customer should be told about missing the date.]"
      ]
    },
    {
      feeling: "empathy", when: "", tone: "high",
      question: "Why show a relationship manager by name when a help link would have done?",
      answer: [
        "[Explain what made you put a person on both screens. Say what you knew about how people ask for help with a policy, where you learned it, and why you picked WhatsApp, chat and video. If it was an assumption, say so.]"
      ]
    },
    {
      feeling: "regret", when: "", tone: "low",
      question: "The policy page has extras, offers and DigiLocker around the pay button. What would you take away now?",
      answer: [
        "[Pick one or two things you would remove or move to after payment, and say why. Include who wanted them there, and what you would want to test with someone who only came to renew.]"
      ]
    }
  ]
};
