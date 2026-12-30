/*
  Case study: CSB Bank mobile app.
  Based on the Figma screens and Soniya's own account of the project.
  Anything in [square brackets] still needs an answer from Soniya.
*/

window.CASE_STUDY = {
  id: "csb-bank",
  community: "r/casestudies",
  author: "u/soniya",
  authorInitial: "S",
  posted: "CSB Bank",
  flair: "UX case study",

  title: "How we organised 75 banking shortcuts in one mobile app",
  summary:
    "CSB Bank’s app covers everything from checking a balance to paying the gas bill, and its Explore products page alone lists 75 shortcuts. These screens use favourites, tabs, search and one full list to help people find the one they came for.",

  images: [
    // Slides with "video" are animations. "src" is the still shown before each one plays.
    { video: "images/csb-bank/hero.mp4", src: "images/csb-bank/hero.jpg", alt: "Animation that ends on three phones on orange showing the CSB Bank side menu, home screen with a savings balance, and My QR Code", caption: "Menu, home and QR code" },
    { video: "images/csb-bank/design-system.mp4", src: "images/csb-bank/design-system.jpg", alt: "Animation that ends on a grid of panels with the Work Sans typeface, eight colours, a family photo, nine icons, buttons and two account cards", caption: "The design system: type, colours, icons and controls" },
    { video: "images/csb-bank/icons.mp4", src: "images/csb-bank/icons.jpg", alt: "Animation that ends on forty black and orange banking line icons in white circles on a peach background", caption: "Forty of the line icons, all in one style" },
    { video: "images/csb-bank/tabs.mp4", src: "images/csb-bank/tabs.jpg", alt: "Animation that ends on a large curved tab bar with Favourites open above eight labelled shortcuts", caption: "Four tabs, eight shortcuts at a time" },
    { video: "images/csb-bank/account-cards.mp4", src: "images/csb-bank/account-cards.jpg", alt: "Animation that ends on a stack of account cards on blue with a savings account balance in front", caption: "Accounts, loans and cards in one stack" },
    { video: "images/csb-bank/scan-and-pay.mp4", src: "images/csb-bank/scan-and-pay.jpg", alt: "Animation that ends on a large QR code in an orange frame beside a profile card and five contacts", caption: "Scan a code, or pick someone you’ve paid before" },
    { video: "images/csb-bank/search.mp4", src: "images/csb-bank/search.jpg", alt: "Animation that ends on a search bar with the word Pay above 13 labelled results", caption: "Search: three letters, thirteen results" },
    { video: "images/csb-bank/share-details.mp4", src: "images/csb-bank/share-details.jpg", alt: "Animation that ends on a phone showing the side menu next to a dialog with three of five account details ticked", caption: "Choosing which account details to share" },
    { video: "images/csb-bank/notifications.mp4", src: "images/csb-bank/notifications.jpg", alt: "Animation that ends on an open, empty mailbox illustration with the text You have no new updates", caption: "What an empty inbox looks like" },
    { video: "images/csb-bank/screens.mp4", src: "images/csb-bank/screens.jpg", alt: "Animation that ends on a tilted wall of CSB Bank app screens on a light blue background", caption: "The app, screen by screen" },
    { src: "images/csb-bank/02.jpg", alt: "Three home screens: a savings account switcher, a personal loan card and a credit card offer", caption: "One card space for accounts, loans and offers" },
    { src: "images/csb-bank/03.jpg", alt: "Home screen with the Accounts, Payments and Deposits tabs open, each showing seven shortcuts and View All", caption: "Each tab shows seven shortcuts, then View All" },
    { src: "images/csb-bank/04.jpg", alt: "Manage Favourites screen with seven selected shortcuts, and search results for the word Pay", caption: "Choosing which shortcuts sit on the home screen" },
    { src: "images/csb-bank/05.jpg", alt: "Explore products page: Accounts open with other groups closed, then Deposits and Debit Card, then Bill Payments", caption: "Explore products: the full list, in six groups" },
    { src: "images/csb-bank/06.jpg", alt: "Search with recent and top searches, the lower half of the home screen with the bottom bar, and the Help Center", caption: "Other ways in: search, the bottom bar and help" },
    { src: "images/csb-bank/07.jpg", alt: "Side menu with settings and support expanded, and a dialog for choosing which account details to share", caption: "Settings in the menu, and sharing only the details you pick" },
    { src: "images/csb-bank/08.jpg", alt: "Scan and Pay camera screen, profile with KYC pending, and a list of notifications", caption: "Scan and pay, a pending KYC and notifications" }
  ],

  facts: [
    ["My role", "Initial UI and creative direction"],
    ["Timeline", "[How long]"],
    ["Worked with", "[Who]"],
    ["Platform", "Mobile app"]
  ],

  body: [
    {
      heading: "The brief",
      text: [
        "This is a mobile banking app for CSB Bank customers, built largely from scratch. It brings savings accounts, loans, deposits, debit cards, investments, UPI and bill payments into one place.",
        "The bank wanted to keep its monogram, and wanted an interface that was simple and would last."
      ]
    },
    {
      heading: "The product",
      text: [
        "The home screen starts with a card for your account and a balance you can hide. Below it are four tabs: Favourites, Accounts, Payments and Deposits. Favourites holds seven shortcuts and a link to change them. The other three show seven shortcuts each, then View All.",
        "Explore products is the long list. It has 75 shortcuts in six groups that open and close, with a search bar at the top. A few shortcuts, such as Manage Debit Cards, sit in more than one group."
      ]
    }
  ],

  // Answers in [square brackets] are prompts for Soniya. Replace the whole bracket with your own words.
  comments: [
    {
      feeling: "brave", when: "", tone: "high",
      question: "How did you find the direction for the app?",
      answer: [
        "I set the first UI and the creative direction. We showed several options, some more experimental and some built on illustration. The bank chose the simpler route, with photos of real people.",
        "We adjusted the blue and orange but stayed close to the bank’s own colours. I didn’t design every screen that came later. Someone else took on the UPI screens after my first round."
      ]
    },
    {
      feeling: "proud", when: "", tone: "high",
      question: "The brand is so blue. How did you keep the app from feeling that way?",
      answer: [
        "With the icons. We drew a custom set in two tones, and the touch of orange breaks up the blue across the whole app. The colours still belong to the bank, but the screens don’t feel heavy."
      ]
    },
    {
      feeling: "joy", when: "", tone: "high",
      question: "What happened in the end?",
      answer: [
        "It was a fairly smooth project. The client was clear on their timelines and expectations. The communications with the dev team were well handled and the app was launched for beta testing."
      ]
    }
  ]
};
