/*
  EVERYTHING YOU NEED TO EDIT FOR THIS CASE STUDY LIVES IN THIS FILE.

  The post is based on the Club Mahindra screens in Figma and Soniya's own account.

  feeling  must match a character in characters.js
  tone     "high" or "low"; used by the "Sort by" menu
  answer   one string per paragraph; the first two lines show as the preview
*/

window.CASE_STUDY = {
  id: "club-mahindra",
  kind: "poc",
  community: "r/casestudies",
  author: "u/soniya",
  authorInitial: "S",
  posted: "Club Mahindra",
  flair: "POC",

  title: "How we brought Club Mahindra’s resorts to life online, in seven days",
  summary:
    "Club Mahindra sells holiday memberships, and most of that selling happened in person. We had seven days to show them a homepage that could do the same job online, and it won us the project.",

  images: [
    // Slides with "video" are animations. "src" is the still shown before each one plays.
    { video: "images/club-mahindra/desktop.mp4", src: "images/club-mahindra/desktop.jpg", alt: "Animation of the desktop homepage scrolling from top to bottom: numbers count up, photo cards fan out, dishes roll in and price stickers pop onto the season cards", caption: "The whole homepage, moving on desktop" },
    { video: "images/club-mahindra/mobile.mp4", src: "images/club-mahindra/mobile.jpg", alt: "Animation of the same homepage on a phone, scrolled and swiped with a finger: cards slide past, photos drop into a pile and the membership form rises up", caption: "The same homepage, moving on a phone" },
    { video: "images/club-mahindra/design-system.mp4", src: "images/club-mahindra/design-system.jpg", alt: "Animation of the design system: close-ups of the heading typeface, the colours, and the buttons and fields, then a zoom out to the full board with a dish cutout, a line drawing and a photo card", caption: "The design system: type, colours, controls and imagery" },
    { src: "images/club-mahindra/03.jpg", alt: "Three phone screens: large numbers with small line drawings inside them, a Gourmet Dining benefit on green cloth, and a collage of member photos with a quote", caption: "On the phone: the club in numbers, its benefits and its members" },
    { src: "images/club-mahindra/02.jpg", alt: "A fan of tilted, torn-edged photo cards for rock climbing, pottery, fishing, ziplining and a junior cooking class, with filters above", caption: "Things to do, fanned out like holiday photos" },
    { src: "images/club-mahindra/05.jpg", alt: "Four season cards named Blue, White, Red and Purple, each with dates, a photo and a round price sticker", caption: "Four seasons, each with its own colour and price sticker" },
    { video: "images/club-mahindra/desktop-to-mobile.mp4", src: "images/club-mahindra/desktop-to-mobile.jpg", alt: "Animation of the Hear from our members section rearranging itself: a wide desktop row of photos and a quote folds into a small pile on a phone, then opens out again", caption: "One section, rearranging from desktop to phone" },
    { src: "images/club-mahindra/07.jpg", alt: "A yellow membership form over a photo of children on a trampoline, shown on a desktop and a phone", caption: "The longer form, in one card on both sizes" }
  ],

  facts: [
    ["My role", "Experience design, web and mobile"],
    ["Timeline", "7 days"],
    ["Worked with", "UX team, project leads"],
    ["Platform", "Website homepage, desktop and phone"]
  ],

  body: [
    {
      heading: "The brief",
      text: [
        "A Club Mahindra membership is a long promise. You pay up front, then holiday at their resorts year after year. Most memberships were sold offline, at corporate events or at the resorts themselves, where people could look around and picture their own family there.",
        "But customers had started buying online. Club Mahindra wanted to know how a website could give people that same feeling."
      ]
    },
    {
      heading: "The idea",
      text: [
        "The fee is easy to see. What you get for it is harder to picture. So the homepage had to show the larger-than-life version: the places, the food, the activities, the trips out, and why it all works for children, couples and senior citizens alike.",
        "That’s why the page never sits still. Photos step out of their frames, paper edges tear, and thin line drawings fly past as you scroll. By the time you reach the form, you should already be planning what to do there."
      ]
    },
    {
      heading: "What I did",
      list: [
        "Took the sections the UX team had planned and breathed life into them",
        "Used what customers told us in interviews to shape the design",
        "Designed the homepage for the web, then carried the same energy over to mobile",
        "Made the case for a livelier direction to the project leads"
      ]
    },
    {
      heading: "What happened",
      text: [
        "We presented the concept to Club Mahindra’s stakeholders and won the business. They felt the homepage showed that the resorts, the activities and the service are worth the money."
      ]
    }
  ],

  comments: [
    {
      feeling: "empathy", when: "", tone: "high",
      question: "What did Club Mahindra’s customers tell you?",
      answer: [
        "Three things kept coming up. The first was relief. Planning a family trip is a lot of work, and the membership took that off their shoulders. They pick a place, and the rest is taken care of.",
        "The second was trust. It’s Mahindra, and people have known that name for years. The third was the places themselves. They liked the resorts and the locations so much that signing up felt like a no-brainer.",
        "Nobody talked about features. They talked about how it felt, so that’s what I designed for."
      ]
    },
    {
      feeling: "stuck", when: "", tone: "low",
      question: "Was everyone on board with something this lively?",
      answer: [
        "Not at first. Our project leads were used to traditional websites, the kind that look like an online shop. They didn’t dislike the idea. They just weren’t sure about it.",
        "So I had to explain why experience-led websites work this way now, and why a holiday deserves more than a grid of products. It took some convincing before they agreed to put it in front of the client."
      ]
    },
    {
      feeling: "brave", when: "", tone: "high",
      question: "A page this busy is fine on a big screen. Weren’t you worried about mobile?",
      answer: [
        "That was the real test. It’s easy to strip everything out on a phone and end up with a list. I wanted people to get the same experience in their hand, and still understand what’s on offer.",
        "It turned out to be one of the things the client liked most: the lively web page still felt lively on a phone."
      ]
    },
    {
      feeling: "joy", when: "", tone: "high",
      question: "Which part did you enjoy the most?",
      answer: [
        "Getting to try something that wasn’t traditional. I had the UX team to bounce ideas off, leads who asked hard questions, and real customer interviews to design from.",
        "We put all of it on the table, brainstormed, and this is what came out. I don’t get that mix on every project."
      ]
    },
    {
      feeling: "regret", when: "", tone: "low",
      question: "Seven days to pitch. How long until you knew you’d got it?",
      answer: [
        "Longer than I expected! The presentation went well and the client was happy, but closing the deal took its time.",
        "We did get the whole project in the end. Phew."
      ]
    }
  ]
};
