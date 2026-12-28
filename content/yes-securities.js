/*
  EVERYTHING YOU NEED TO EDIT FOR THIS CASE STUDY LIVES IN THIS FILE.

  The post is based only on the YES Securities screens in Figma.
  Anything in [square brackets] still needs an answer from you.

  feeling  must match a character in characters.js
  tone     "high" or "low"; used by the "Sort by" menu
  answer   one string per paragraph; the first two lines show as the preview
*/

window.CASE_STUDY = {
  id: "yes-securities",
  kind: "poc",
  community: "r/casestudies",
  author: "u/soniya",
  authorInitial: "S",
  posted: "YES Securities",
  flair: "POC",

  title: "How we dressed one investing homepage in four different styles",
  summary:
    "This POC is a homepage idea for YES Securities, shown as four variations of one design. The words, photos and order of sections stay the same, so you can compare the colour, the background and the layout.",

  images: [
    // Slides with "video" are animations. "src" is the still shown before each one plays.
    { video: "images/yes-securities/hero.mp4", src: "images/yes-securities/hero.jpg", alt: "Animation that ends on the YES Securities homepage banner above a dark blue card where a smiling man with a laptop leans out past the top edge", caption: "The banner, with someone stepping out of it" },
    { video: "images/yes-securities/four-styles.mp4", src: "images/yes-securities/four-styles.jpg", alt: "Animation that ends on a homepage in a window above a switcher with five options: Cards, Gradient, Colour, Red buttons and White", caption: "One homepage, dressed differently" },
    { video: "images/yes-securities/design-system.mp4", src: "images/yes-securities/design-system.jpg", alt: "Animation that ends on a grid of panels with the Archivo typeface, eight colours, a photo cutout, nine icons, buttons, tabs and a stocks card", caption: "The design system: type, colours, icons and controls" },
    { video: "images/yes-securities/start-investing.mp4", src: "images/yes-securities/start-investing.jpg", alt: "Animation that ends on a Start investing today section with three investor tabs above cards for a first investment, stocks, funds, a magazine and investor personality", caption: "Start by saying what kind of investor you are" },
    { video: "images/yes-securities/trading-platforms.mp4", src: "images/yes-securities/trading-platforms.jpg", alt: "Animation that ends on a phone with a fund price chart and a tablet with a portfolio summary on dark blue", caption: "The trading platforms on phone and tablet" },
    { video: "images/yes-securities/illustrations.mp4", src: "images/yes-securities/illustrations.jpg", alt: "Animation that ends on four coloured panels with a bag of coins, a magnifying glass, a clipboard with a pencil, and a magnet pulling in coins", caption: "Four illustrations from the trading platform" },
    { video: "images/yes-securities/market-reading.mp4", src: "images/yes-securities/market-reading.jpg", alt: "Animation that ends on a stack of photo cards under Blogs, Videos and Podcasts tabs, with hands holding blue fertiliser on the front card", caption: "Something to read about the markets" },
    { video: "images/yes-securities/homepages.mp4", src: "images/yes-securities/homepages.jpg", alt: "Animation that ends on four tilted homepage designs side by side on bright blue", caption: "The full homepages, side by side" },
    { src: "images/yes-securities/02.jpg", alt: "Four full homepages side by side with the same sections: a white one, one with a blue banner, one with blue gradients, and one built from rounded cards", caption: "One homepage, four styles: white, colour banner, gradient and cards" },
    { src: "images/yes-securities/03.jpg", alt: "Four versions of the top banner: white with blue buttons, white with red buttons, soft blue colour, and a blue gradient fading to white", caption: "The banner: blue or red buttons on white, then colour, then a gradient" },
    { src: "images/yes-securities/04.jpg", alt: "Start investing today section with tabs for new investors, expert investors and pro traders, above cards for a first investment, stocks, funds, a magazine and an investor personality link", caption: "Pick the kind of investor you are, then pick a card" },
    { src: "images/yes-securities/05.jpg", alt: "Invest with our smart trading platforms section, with a fund page on a phone and a portfolio summary on a tablet against dark blue", caption: "The trading platforms, shown on a phone and a tablet" },
    { src: "images/yes-securities/06.jpg", alt: "Stay ahead in the markets section with tabs for blogs, videos and podcasts, and three article cards with photos", caption: "Market reading near the end of the page, here in the gradient style" }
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
        "The POC shows how a YES Securities homepage could look in a bold style with strong colours and large images. It takes one page and tries that style four ways, from mostly white to a layout made of cards.",
        "[Who asked for this POC, and what did they want to see? Was it for a pitch, a redesign or something else?]"
      ]
    },
    {
      heading: "The design",
      text: [
        "The first variation keeps the page white and open, and picks out “investment partner” in blue. It comes with blue buttons or red ones. The second fills the banner with soft blue, and the third uses a blue gradient that returns further down the page.",
        "The fourth changes the layout too. The large sections become rounded cards with space around them, and the man in the photo leans out past the edge of his. In every version, the banner has a mobile number field, so opening an account can start right there."
      ]
    },
    {
      heading: "What the POC covers",
      list: [
        "A banner with a sign-up field, a QR code for the app, and chat buttons",
        "A strip of market prices, placed below the banner on the white version and at the very top on the others",
        "A Start investing section with tabs for new investors, expert investors and pro traders",
        "A section for the trading platforms",
        "Blogs, videos and podcasts about the markets",
        "Four style variations, plus a second button colour for the white one"
      ]
    },
    {
      heading: "What happened",
      text: [
        "[Did the client go ahead with this? If so, say which variation they chose and what changed afterwards. If not, say what you know about why.]"
      ]
    }
  ],

  // Each answer is a prompt for Soniya. Replace the whole bracket with your own words.
  comments: [
    {
      feeling: "curious", when: "", tone: "high",
      question: "Why keep every word and photo the same across all the versions?",
      answer: [
        "[Explain how you planned the comparison. Say whether keeping the content fixed was your choice, what you wanted the client to notice, and whether you dropped any other variations along the way.]"
      ]
    },
    {
      feeling: "doubt", when: "", tone: "low",
      question: "Red buttons on a page that also shows falling prices in red. Were you sure about that?",
      answer: [
        "[Explain why you made a red button version. Say whether it came from the red tick in the logo or from someone’s request, what worried you about red next to the market prices, and which button colour you would pick.]"
      ]
    },
    {
      feeling: "brave", when: "", tone: "high",
      question: "Which of the four would you have fought for?",
      answer: [
        "[Name one variation and give two or three reasons. Say what it does better than the others, what it gives up, and whether you told the client which one you preferred.]"
      ]
    },
    {
      feeling: "empathy", when: "", tone: "high",
      question: "How did you decide what a first-time investor should see under “I Am New To Investing”?",
      answer: [
        "[Explain how you chose the coin jar, the beginner stocks, the low risk funds and the personality link. Say what you knew about new investors and where it came from, and what you would have shown under the expert and pro trader tabs.]"
      ]
    },
    {
      feeling: "stuck", when: "", tone: "low",
      question: "What was hardest about turning full-width sections into cards?",
      answer: [
        "[Describe one problem you hit in the card version, such as fitting the tablet, spacing the sections, or letting the man’s photo break out of its card. Say what you tried first and how you solved it.]"
      ]
    }
  ]
};
