/*
  EVERYTHING YOU NEED TO EDIT FOR THIS CASE STUDY LIVES IN THIS FILE.

  Based on the Figma screens and Soniya's own account of the project.
  Anything in [square brackets] still needs an answer from you.

  feeling  must match a character in characters.js
  tone     "high" or "low"; used by the "Sort by" menu
  answer   one string per paragraph; the first two lines show as the preview
*/

window.CASE_STUDY = {
  id: "easy-pay",
  community: "r/casestudies",
  author: "u/soniya",
  authorInitial: "S",
  posted: "EasyPay Merchant",
  flair: "UX case study",

  title: "How we put a shop’s ledger, wallet and gold locker in one app",
  summary:
    "EasyPay Merchant is a mobile app that brings a shopkeeper’s payments, customer credit, loans, savings in gold and commission together. The design borrows things a shop already knows, like a spiral notebook, a wallet and a safe, to keep all that money easy to read.",

  images: [
    // Slides with "video" are animations. "src" is the still shown before each one plays.
    { video: "images/easy-pay/home-swipe.mp4", src: "images/easy-pay/home-swipe.jpg", alt: "Animation of the Easy Pay home screen: balance cards are swiped away one by one like a deck, then the view pulls back to three phones with gold, home and a debit card", caption: "The home screen, one swipe at a time" },
    { video: "images/easy-pay/design-system.mp4", src: "images/easy-pay/design-system.jpg", alt: "Animation of the design system: close-ups of the typeface, the colours, and the buttons and fields, then a zoom out to the full board with an illustration, icons and a debit card", caption: "The design system: type, colours, controls and imagery" },
    { video: "images/easy-pay/illustrations.mp4", src: "images/easy-pay/illustrations.jpg", alt: "Animation of four illustrations on phones: a shop and card, gold bars with a shield, a stopwatch with a small bank, and a receipt with coins, each dropping into place", caption: "Four illustrations that introduce what’s inside" },
    { video: "images/easy-pay/card-machine.mp4", src: "images/easy-pay/card-machine.jpg", alt: "Animation of a green card machine: a purple Easy Pay card slides in, a PIN bubble appears and a receipt prints", caption: "Card, PIN, receipt: the counter in one drawing" },
    { video: "images/easy-pay/charts.mp4", src: "images/easy-pay/charts.jpg", alt: "Animation of six charts drawing themselves: daily transactions, gold price, amount and commission, a credit score dial, a credit limit ring and commission by service", caption: "Every chart in the app, drawing itself" },
    { video: "images/easy-pay/cards.mp4", src: "images/easy-pay/cards.jpg", alt: "Animation of four columns of cards drifting past each other, including balances, loans, gold, a debit card, the Khata and offers", caption: "The cards: balances, loans, gold, offers and more" },
    { video: "images/easy-pay/icons.mp4", src: "images/easy-pay/icons.jpg", alt: "Animation of 54 line icons with green accents popping up from the centre, then a green ripple passing through the grid", caption: "54 line icons, one green accent" },
    { video: "images/easy-pay/wallet.mp4", src: "images/easy-pay/wallet.jpg", alt: "Animation of a drawn wallet: a tap on the clasp opens it and three green slips with balances slide up", caption: "A wallet you tap to open" },
    { video: "images/easy-pay/gold-locker.mp4", src: "images/easy-pay/gold-locker.jpg", alt: "Animation of a drawn safe: the dial turns, the door swings open and gold bars appear with holdings, invested amount and current value", caption: "A gold locker with a dial that turns" },
    { video: "images/easy-pay/khata.mp4", src: "images/easy-pay/khata.jpg", alt: "Animation of three My Khata screens: a close-up of the spiral notebook ledger, then an entry where the amount goes over the credit limit and the field shakes", caption: "My Khata, and what happens when credit runs past the limit" },
    { video: "images/easy-pay/status.mp4", src: "images/easy-pay/status.jpg", alt: "Animation of four status illustrations: a payment that succeeds, one that fails, an hourglass for waiting, and a bubble for entering a PIN", caption: "Success, failure, waiting and entering a PIN" },
    { video: "images/easy-pay/screens.mp4", src: "images/easy-pay/screens.jpg", alt: "Animation of five long app screens, tilted side by side and scrolling in opposite directions", caption: "The full screens, end to end" },
    { src: "images/easy-pay/02.jpg", alt: "Three introduction screens with illustrations for the current account, Digi Gold and payments", caption: "A short introduction to what’s inside" },
    { src: "images/easy-pay/03.jpg", alt: "Business home screens showing net worth, a daily turnover comparison, and shortcuts to the Khata and other services", caption: "The Business side: how the shop is doing" },
    { src: "images/easy-pay/04.jpg", alt: "Transfer Money screens: choosing who to pay, a balance with a pre-approved loan offer, and a successful transfer", caption: "Sending money, from contact to receipt" },
    { src: "images/easy-pay/05.jpg", alt: "The Services tab, a prompt to insert a card into a card machine, and a prompt to enter a PIN on the device", caption: "The Services side: cash and balance checks at the counter" },
    { src: "images/easy-pay/06.jpg", alt: "A drawn wallet shown closed and then open, next to a Commission Earned screen with a chart", caption: "A wallet that opens, and the commission it leads to" },
    { src: "images/easy-pay/07.jpg", alt: "My Khata start screen, a ledger drawn as a spiral notebook, and an Add Entry form with a credit limit warning", caption: "My Khata: who owes what, with a limit on credit" },
    { src: "images/easy-pay/08.jpg", alt: "Loans screens: a pre-approved business loan, a credit score dial, and a message to wait for fresh offers", caption: "Loans, a credit score, and what to show while you wait" },
    { src: "images/easy-pay/09.jpg", alt: "An open gold locker showing holdings, two ways to sell gold, and a failed monthly plan with a Try Again button", caption: "A gold locker you can open, and a plan that fails" }
  ],

  facts: [
    ["My role", "UI, from colour research to build checks"],
    ["Timeline", "[How long]"],
    ["Worked with", "Developers, QA, an illustrator"],
    ["Platform", "Mobile app"]
  ],

  body: [
    {
      heading: "The brief",
      text: [
        "EasyPay Merchant is for local shopkeepers in India’s smaller cities and towns. They use it to run their own business and to offer services to their customers. The list is long: accounts, cards, payments, digital gold, loans, a Khata, a wallet and more.",
        "The client first wanted every service visible without scrolling. They also wanted to stand apart from the colours Indian fintech apps usually use, and looked to products like Robinhood and Revolut."
      ]
    },
    {
      heading: "The product",
      text: [
        "The home screen has two sides. Business is the shop’s own money: balance, loans, ledger and savings. Services is what the shop can do for its customers, such as cash withdrawals, money transfers and bill payments. A banner there offers commission for each service completed.",
        "Some of the money sits inside familiar objects. My Khata, the ledger of who owes what, looks like a spiral notebook. The Limit Balance is a wallet you tap to open. Gold is kept in a tejori, a locker with a door."
      ]
    },
    {
      heading: "What I did",
      list: [
        "Researched the colours fintech apps use, to find one that could stand apart",
        "Carried most of the UI from start to finish, with another person helping on illustrations",
        "Used isometric illustration to give the app its own look",
        "Kept the charts direct, so nobody has to learn how to read them",
        "Worked with developers on flows and on how screens adapt to different sizes",
        "Checked the builds after development and sent back fixes for hierarchy and icons"
      ]
    },
    {
      heading: "What happened",
      text: [
        "The designs were delivered and we checked them in the builds, but the app didn’t launch.",
        "What I took from it is that simplifying has limits. An app that does this much will always take some learning."
      ]
    }
  ],

  // Answers in [square brackets] are prompts for Soniya. Replace the whole bracket with your own words.
  comments: [
    {
      feeling: "curious", when: "", tone: "high",
      question: "Why does the ledger look like a notebook, and the gold sit in a locker?",
      answer: [
        "So people recognise each part at a glance. A shopkeeper already knows a wallet, a Khata diary and a tejori. With this many services, a familiar object helps you remember where things are.",
        "We kept the references subtle. It’s still an app about money, and it shouldn’t stop feeling serious."
      ]
    },
    {
      feeling: "panic", when: "", tone: "low",
      question: "Payments, loans, gold, a ledger, bills. How did you stop the home screen from falling apart?",
      answer: [
        "The client wanted all the services above the fold. But if everything is at the top, nothing is easy to find. The real work was helping people discover the full list without showing it all at once."
      ]
    },
    {
      feeling: "brave", when: "", tone: "high",
      question: "Robinhood and Revolut, for a shop in a small town?",
      answer: [
        "That was the tension. The client wanted to look different from the Indian fintech apps people know, and liked those international products. The people using it would be merchants in tier-2 and tier-3 cities.",
        "I started with research into the colours fintech apps use. The illustrations gave us the distinct look, and the everyday objects kept it familiar."
      ]
    },
    {
      feeling: "proud", when: "", tone: "high",
      question: "What part of your work here doesn’t show in the screens?",
      answer: [
        "The checking after development. There were a lot of screens and edge cases on short timelines, and QA was running while we were still designing.",
        "I went through the builds and sent corrections, again and again, when the hierarchy or the icons had slipped. That is design work too."
      ]
    }
  ]
};
