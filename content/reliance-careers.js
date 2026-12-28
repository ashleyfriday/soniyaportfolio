/*
  Everything you need to edit for this case study lives in this file.
  It is based only on what the Figma screens show.
  Anything in [square brackets] still needs an answer from you.
*/

window.CASE_STUDY = {
  id: "reliance-careers",
  community: "r/casestudies",
  author: "u/soniya",
  authorInitial: "S",
  posted: "Reliance Industries",
  flair: "UX case study",

  title: "How we designed a careers homepage that starts with the job search",
  summary:
    "The first thing you can do on this Reliance careers homepage is look for a job. Scroll down and it shows you what working there could be like, from training and cities to benefits and how to apply.",

  images: [
    // Slides with "video" are animations. "src" is the still shown before each one plays.
    { video: "images/reliance-careers/hero.mp4", src: "images/reliance-careers/hero.jpg", alt: "Animation that ends on the Reliance careers homepage with Manage typed in the search bar and five matching roles below", caption: "Matching roles appear as you type" },
    { video: "images/reliance-careers/design-system.mp4", src: "images/reliance-careers/design-system.jpg", alt: "Animation that ends on a grid of panels with the JioType typeface, a navy and gold palette, line icons, buttons, fields and a photo card", caption: "The design system: type, colours, icons and controls" },
    { video: "images/reliance-careers/menus.mp4", src: "images/reliance-careers/menus.jpg", alt: "Animation that ends on three navigation menus open side by side over the homepage photo", caption: "Three menus: programmes, life at Reliance and help" },
    { video: "images/reliance-careers/timeline.mp4", src: "images/reliance-careers/timeline.jpg", alt: "Animation that ends on a career timeline from Joined as an Intern to Promoted to Lead, with the 2017 leadership programme open in the middle", caption: "One career, from intern to lead" },
    { video: "images/reliance-careers/city-cards.mp4", src: "images/reliance-careers/city-cards.jpg", alt: "Animation that ends on a Jamnagar card in front, with tilted Kolkata and Nagpur cards on either side and a city search below", caption: "Finding an office by city" },
    { video: "images/reliance-careers/benefits.mp4", src: "images/reliance-careers/benefits.jpg", alt: "Animation that ends on four tall photo panels for education, medical, parental and lifestyle benefits", caption: "Four benefits, four photos" },
    { video: "images/reliance-careers/jobs-created.mp4", src: "images/reliance-careers/jobs-created.jpg", alt: "Animation that ends on the number 2,32,822+ jobs created over a photo of employees in work uniforms", caption: "One large number over the people behind it" },
    { video: "images/reliance-careers/sustainability.mp4", src: "images/reliance-careers/sustainability.jpg", alt: "Animation that ends on five round photos, with Rural transformation largest in the centre", caption: "Social work, one theme at a time" },
    { video: "images/reliance-careers/resource-center.mp4", src: "images/reliance-careers/resource-center.jpg", alt: "Animation that ends on an accordion with How to apply open, showing five numbered steps", caption: "How to apply, in five steps" },
    { video: "images/reliance-careers/screens.mp4", src: "images/reliance-careers/screens.jpg", alt: "Animation that ends on a tilted wall of careers site screens in three columns", caption: "The homepage and its states" },
    { src: "images/reliance-careers/02.jpg", alt: "Job search with Manage typed in and five matching roles listed with their location", caption: "Matching roles appear as you type" },
    { src: "images/reliance-careers/03.jpg", alt: "Grow with Reliance menu open, listing six programmes including a summer internship and Step Up", caption: "Growth programmes, one click from the menu" },
    { src: "images/reliance-careers/04.jpg", alt: "Programs designed for growth section with a career timeline from intern to lead", caption: "Programmes told through one career, intern to lead" },
    { src: "images/reliance-careers/05.jpg", alt: "Work where you thrive section with a row of city cards, a city search and a View All Locations button", caption: "Browse by city, or search for one" },
    { src: "images/reliance-careers/06.jpg", alt: "Benefits section with four photo cards for education, medical, parental and lifestyle benefits", caption: "Four kinds of benefits, side by side" },
    { src: "images/reliance-careers/07.jpg", alt: "Company values carousel with Integrity, Excellence and One Team", caption: "Company values, each in a sentence or two" },
    { src: "images/reliance-careers/08.jpg", alt: "Sustainability and responsibility carousel with Rural transformation in the centre", caption: "The company’s social work, by theme" },
    { src: "images/reliance-careers/09.jpg", alt: "Resource center with How to apply open, showing five steps from application submission to final outcome", caption: "How to apply, in five steps" }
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
        "This is a careers homepage for Reliance Industries. It seems to be for people at different stages: the menu lists a summer internship and a graduate engineer programme, and the job search suggests manager roles.",
        "[What did Reliance ask for, and what was wrong with the careers site they had before?]"
      ]
    },
    {
      heading: "The product",
      text: [
        "The search bar sits in the middle of the first screen. Type part of a job title and matching roles drop down with their location, plus a button to view all jobs.",
        "Below that, each section covers one part of working there. A gold label on the left edge names the section you’re in, and a row of dots shows how many there are. The page ends with help on writing a resume, applying and preparing for an interview."
      ]
    },
    {
      heading: "What the design covers",
      list: [
        "Job search, with suggestions as you type",
        "Menus for growth programmes, life at Reliance, and help and support",
        "A career timeline that shows where each programme fits in",
        "City cards, with a separate search for locations",
        "Sections for benefits, values, social work and news",
        "Separate logins for users and vendors, and a resource centre for applicants"
      ]
    },
    {
      heading: "What happened",
      text: [
        "[What happened after you handed this over? Say whether it was built or went live, what changed along the way, and any feedback or results you can share.]"
      ]
    }
  ],

  comments: [
    {
      feeling: "curious", when: "", tone: "high",
      question: "Why does the page open with a job search instead of the company story?",
      answer: [
        "[Who decided the search bar should come first, and why? Mention any other first screens you tried, and what you knew about why people visit the site.]"
      ]
    },
    {
      feeling: "stuck", when: "", tone: "low",
      question: "This is a long homepage. How did you decide what stayed and in what order?",
      answer: [
        "[Which sections did Reliance insist on, and which did you argue for or against? Explain how you settled the order, from programmes to the resource centre, and where the side labels came from.]"
      ]
    },
    {
      feeling: "brave", when: "", tone: "high",
      question: "Why show the growth programmes as one person’s career timeline?",
      answer: [
        "[Where did the idea of going from intern to lead on a timeline come from? Say what the simpler option was, such as a list or cards, and how you got the client to agree.]"
      ]
    },
    {
      feeling: "empathy", when: "", tone: "high",
      question: "What did you do for someone who is nervous about applying?",
      answer: [
        "[Why did you include the five application steps, resume advice and interview tips? Share what you knew about applicants’ worries, and whether this content came from you or from Reliance.]"
      ]
    },
    {
      feeling: "doubt", when: "", tone: "low",
      question: "Is the page trying to do too much, and what would you change now?",
      answer: [
        "[Pick one section you would cut, shorten or move today and say why. If you never got to test the page with job seekers, say so, and explain what you would check first.]"
      ]
    }
  ]
};
