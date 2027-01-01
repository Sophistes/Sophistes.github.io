/* ------------------------------------------------------------------
   EDIT YOUR CONTENT HERE
   Projects, photos and books all live in this file. Copy a block,
   change the words, save, and the site updates itself.

   Each project's "steps" become the tabs in its case study.
   A step can have: text, list, image, doc (Google Doc ID),
   slides (Google Slides ID), or groups (small headed lists).
------------------------------------------------------------------- */

const LESSONS = "https://heathersportfolio.s3.us-east-2.amazonaws.com/";

const PROJECTS = [
  {
    id: "phishing-emails",
    title: "Social Engineering: Phishing Emails",
    type: "elearning",
    size: "large",
    cover: "images/emails-cover.jpg",
    coverAlt: "Illustrated employee checking email, shown on a laptop",
    short: "A scenario-based lesson that teaches employees to spot suspicious emails and know what to do next.",
    intro: "This scenario-based eLearning experience includes information about how to keep yourself safe from phishing attacks and what to do when something looks suspicious.",
    lesson: LESSONS + "Phishing/Phishing/story.html",
    facts: {
      Audience: "New and current employees",
      Responsibilities: "Instructional design, eLearning development, graphic design",
      Tools: "Articulate Storyline 360, Adobe Illustrator, Adobe After Effects, Google Docs, Figma"
    },
    steps: [
      { name: "Problem", text: "I designed this concept project for a fictional online company where suspicious emails still get past security and look real." },
      { name: "Process", text: "I set a performance goal, then built an action map, storyboard, and visual mockup before developing the final lesson in Storyline." },
      { name: "Goal", text: "My goal was for 25% of new employees to report suspicious activity by the second quarter after launch, measured with simulated phishing emails." },
      { name: "Action map", text: "I built an action map to define the overall goal and the actions employees need to take.", image: "images/emails-action-map.jpg", alt: "Action map linking the performance goal to reviewing an email, forwarding it to IT, and the possible outcomes" },
      { name: "Storyboard", text: "Next, I wrote a storyboard covering the risks, the consequences of exposure, and the steps to prevent or respond to an attack.", doc: "1MIKtzUwr32gNNMEjmBxay8VeM7HBQ9GAZJuCqo3OIIw" },
      { name: "Visuals", text: "I chose complementary colors, typefaces, and illustrations, then customized the visuals in Figma.", image: "images/emails-visuals.jpg", alt: "Figma board with the lesson's color scheme, buttons, typefaces and illustration" }
    ],
    related: { id: "instructor-led", label: "See the instructor-led version" }
  },
  {
    id: "phishing-texts",
    title: "Social Engineering: Phishing Texts",
    type: "elearning",
    size: "medium",
    cover: "images/texts-cover.jpg",
    coverAlt: "Illustrated person with a laptop, shown on a laptop screen",
    short: "A follow-up lesson on fake recruiters and impersonation, inspired by my own job search.",
    intro: "A scenario-based lesson that helps job seekers and employees recognize fake recruiters and other impersonation scams in texts and direct messages.",
    lesson: LESSONS + "Social+Engineering+Phishing+Texts/Social+Engineering+Phishing+Texts/story.html",
    facts: {
      Audience: "Job seekers, new and current employees",
      Responsibilities: "Instructional design, eLearning development, graphic design",
      Tools: "Articulate Storyline 360, Figma, Adobe Illustrator, Google Docs"
    },
    steps: [
      { name: "Problem", text: "While applying for jobs on LinkedIn, I started hearing from people pretending to be recruiters. I created this concept project to help others spot the same scam before they share personal information." },
      { name: "Process", text: "I built on the first lesson in the series, reusing its color scheme and visual style to stay consistent and save production time. Then I created a new action map, storyboard, and realistic scenario around text conversations." },
      { name: "Action map", text: "I mapped how a scam conversation unfolds, what personal information is at risk, and what a safe response looks like.", image: "images/texts-action-map.jpg", alt: "Action map of a scam text conversation and the safe response" },
      { name: "Storyboard", text: "I based the scenario on a true story, following a job seeker from the first message to the moment they realize something is wrong.", doc: "1WnKC2Ao_C1PTwHfMg3TCYzIo_7-XRc_q4Sr6UcI_xWE" },
      { name: "Visuals", text: "I kept the look of the first lesson and updated the illustrations to fit the new story.", image: "images/texts-visuals.jpg", alt: "Figma board with the series color scheme, buttons, typefaces and new illustration" }
    ]
  },
  {
    id: "vyond-series",
    title: "Phishing Awareness Series",
    type: "video",
    size: "medium",
    cover: "images/vyond-cover.jpg",
    coverAlt: "Animated presenter at a desk in the Recognizing Phishing Attempts video",
    short: "A three-phase awareness program, with Phase 2 produced as an animated Vyond video.",
    intro: "A three-phase phishing awareness program for a fictional company. I planned the full series, then developed Phase 2 as an animated Vyond video with a script and storyboard.",
    video: "Om-Drx08ES4",
    facts: {
      Audience: "All employees with access to peripheral devices and sensitive data (Exec, IT, CS, Purchasing, etc.)",
      Objective: "Build employee awareness and positive behaviors against phishing over time, strengthening corporate cyber resilience and mitigation"
    },
    steps: [
      { name: "Training phases", groups: [
        { title: "Phase 1: Introduction to Cybersecurity and Phishing Fundamentals", list: ["Introduce basic concepts such as encryption, authentication, and password protection.", "Define cybersecurity and phishing attack methods.", "Explain why phishing awareness is important and how phishing threatens the business."] },
        { title: "Phase 2: Recognizing Phishing Attempts", list: ["Identify phishing attempts in various forms (emails, texts, calls, and QR codes).", "Review red flags and common mistakes.", "Practice with built-in interactions for different types of phishing, such as email and phone."] },
        { title: "Phase 3: Effectively Recognize and Respond to Phishing", list: ["Understand why it's important to respond swiftly to suspected phishing attempts (mitigation).", "Follow the key steps after identifying a suspected phishing attempt.", "Use the proper channel to report these attempts."] }
      ] },
      { name: "Strategy", text: "A versatile set of lessons supporting interactive eLearning and vILT/ILT.", groups: [
        { title: "Activities", list: ["Interactive eLearning lesson (Articulate Storyline/Vyond) with phishing email and text message simulations", "Role-playing scenarios", "Knowledge checks: 3-5 non-graded questions per lesson and/or one summative assessment at the end with a percentage score to show passing", "Drag and drop interactions for physical engagement"] },
        { title: "Supporting materials", list: ["Quick reference guides", "Infographics", "FAQs"] }
      ] },
      { name: "Timeline and metrics", text: "The timeline will depend on the selected training method. Based on its complexity and integration method, each topic's introduction is estimated to take 1 to 2 weeks.", groups: [
        { title: "Metric tracking", list: ["Participation rates, based on LMS assignments.", "Results of simulated phishing attempts, used to automatically enroll employees in training.", "The rate of phishing reports sent to IT."] }
      ] },
      { name: "Phase 2 script", text: "The written documentation for the Phase 2 video.", doc: "1cF0uCsbCn9mGxRoGY41NKyUmMmA9aa2csMGqVcTGHbc" },
      { name: "Phase 2 storyboard", text: "The storyboard I worked from in Vyond.", doc: "1xeYQJ_R_3miK92HYX8ePmBDZvUDJkXuzUghVyq-iyFo" }
    ]
  },
  {
    id: "instructor-led",
    title: "Phishing Emails, Instructor-Led",
    type: "ilt",
    size: "large",
    cover: "images/ilt-cover.jpg",
    coverAlt: "Hands holding a tablet that shows an illustrated training session",
    short: "A complete 60-minute training package for virtual or in-person delivery.",
    intro: "A 60-minute session on spotting and reporting phishing emails, designed for virtual or in-person delivery. It's a complete training package for a fictional company: slides, a design document, a facilitator guide, a participant guide, and a self-paced lesson for anyone who can't attend.",
    facts: { Format: "vILT/ILT, 60 minutes", Tools: "Google Slides, Google Docs, Canva, Articulate Storyline" },
    steps: [
      { name: "Slides", slides: "1KnXQ-7YcfPuFYMBI033CbPjTeETGjpUmbQD-x10y_jg", text: "The presentation used to run the session." },
      { name: "Design document", doc: "1H6gzikVE4oSMfjhyaGZckqMDzoFigzPv2XqkAm3pbXc", text: "The plan behind the session." },
      { name: "Facilitator guide", doc: "1_uiaZExLI_KlqUUTDRFS0WFHYgvhKAUmB7brP1A-bXc", text: "For the person leading the session." },
      { name: "Participant guide", doc: "1P-XyGKEB5fbHQDFERJo3Pa4QynnGgJZi-pze_CXfoV0", text: "For the people attending." }
    ],
    related: { id: "phishing-emails", label: "See the self-paced lesson" }
  },
  {
    id: "mastering-teamwork",
    title: "Mastering Teamwork: Together Everyone Achieves More",
    type: "elearning",
    size: "small",
    cover: "images/teamwork-cover.jpg",
    coverAlt: "Four illustrated coworkers talking around a table",
    short: "A short lesson on the habits that make someone a strong teammate.",
    intro: "A short lesson on the habits that make someone a strong teammate, built from action map to finished course.",
    lesson: LESSONS + "Mastering+Teamwork/Mastering+Teamwork_+Together+Everyone+Achieves+More/story.html",
    facts: {
      Audience: "Employees across teams and departments",
      Responsibilities: "Storyboarding, instructional design, assessment creation, graphic design, eLearning development",
      Tools: "Articulate Storyline 360, Figma, Adobe Illustrator, Google Docs, Photoshop"
    },
    steps: [
      { name: "Problem", text: "Teams often bring together people with different roles, locations, and communication styles, but employees aren't always shown what good teamwork looks like. I designed this concept project to make those behaviors clear and easy to practice." },
      { name: "Process", text: "I started with an action map, wrote a text-based storyboard, designed the visuals in Figma, and built the final lesson in Storyline.", link: { label: "Content reference: Skillsoft", url: "https://www.youtube.com/watch?v=0t_XUUcM1ng" } },
      { name: "Objectives", text: "Written with Bloom's Taxonomy.", list: ["Identify and describe key traits of an effective and collaborative team member. (Remembering, Understanding)", "Evaluate the impact of effective team behaviors. (Evaluating)"] },
      { name: "Action map", image: "images/teamwork-action-map.jpg", alt: "Color-coded action map for the teamwork lesson" },
      { name: "Storyboard", text: "After completing the action map, I developed a text-based storyboard outlining the learning objectives, interactive elements, and knowledge checks.", doc: "1m2fxtdtfAmjK5Tw07rfbylOMU7LjCpmNrPTek7Fhy80" },
      { name: "Visuals", text: "The branding scheme for this lesson is inspired by color psychology, featuring variations of blue, green, and purple to evoke calmness, promote communication, and spark creativity.", image: "images/teamwork-visuals.jpg", alt: "Figma board with the teamwork lesson's colors, typefaces and buttons" }
    ]
  },
  {
    id: "what-is-addie",
    title: "What is ADDIE?",
    type: "elearning",
    size: "small",
    cover: "images/addie-cover.jpg",
    coverAlt: "Hands typing on a laptop that shows the ADDIE lesson",
    short: "A demo lesson with learning goals and hover-over animations.",
    intro: "A demo lesson that showcases a few key elements such as basic lesson instructions, learning goals, and hover-over animations.",
    lesson: LESSONS + "What+is+ADDIE/What+is+ADDIE/story.html",
    facts: { Tools: "Articulate Storyline" },
    steps: []
  },
  {
    id: "job-aids",
    title: "Job Aids & Infographics",
    type: "jobaid",
    size: "small",
    cover: "images/infographic-poster.jpg",
    coverAlt: "Phishing awareness poster",
    short: "Quick references people can use without going back to the full training.",
    intro: "Quick references people can use on the job, without going back to the full training.",
    gallery: [
      { src: "images/infographic-poster.jpg", title: "Phishing Awareness Poster", text: "A one-glance reminder for break rooms, office walls, or a company intranet." },
      { src: "images/infographic-4-ways.jpg", title: "4 Ways to Spot a Phishing Email", text: "A quick reference that supports the Phishing Emails lesson." }
    ],
    steps: []
  }
];

const PHOTOS = [
  { src: "images/photo-6.jpg",  set: "cars",   caption: "Personal car 🥰",         alt: "White Mustang on a palm-lined road" },
  { src: "images/photo-8.jpg",  set: "cars",   caption: "Mustang Magazine",        alt: "Dark blue Mustang convertible" },
  { src: "images/photo-9.jpg",  set: "cars",   caption: "Mustang Magazine",        alt: "5.0 engine in a red Mustang" },
  { src: "images/photo-7.jpg",  set: "cars",   caption: "The FIRM",                alt: "Gray Mustang on a race track" },
  { src: "images/photo-10.jpg", set: "cars",   caption: "Dream Car Garage: Supra", alt: "Supra steering wheel" },
  { src: "images/photo-11.jpg", set: "cars",   caption: "Dream Car Garage: Supra", alt: "Supra lettering on dark metal" },
  { src: "images/photo-3.jpg",  set: "nature", caption: "Macro photography",       alt: "Small insect on a purple flower" },
  { src: "images/photo-2.jpg",  set: "nature", caption: "Macro photography",       alt: "Ladybug on sand" },
  { src: "images/photo-1.jpg",  set: "nature", caption: "Macro photography",       alt: "Red flowers with water drops" },
  { src: "images/photo-4.jpg",  set: "nature", caption: "Macro photography",       alt: "Spider in its web" },
  { src: "images/photo-5.jpg",  set: "nature", caption: "Aerial photography",      alt: "Ponds and trees seen from above" }
];

/* "spine" is an optional shorter title for the book's spine */
const BOOKS = [
  { title: "Design for How People Learn", author: "Julie Dirksen" },
  { title: "Talk to the Elephant", author: "Julie Dirksen" },
  { title: "Crucial Conversations", author: "Patterson, Grenny, McMillan, and Switzler" },
  { title: "Growing Pains", author: "Eric G. Flamholtz and Yvonne Randle" },
  { title: "Changing the Game", author: "Eric G. Flamholtz and Yvonne Randle" },
  { title: "Games People Play", author: "Eric Berne, M.D." },
  { title: "The Inner Game of Management", author: "Eric G. Flamholtz and Yvonne Randle" },
  { title: "Corporate Culture: The Ultimate Strategic Asset", spine: "Corporate Culture", author: "Eric G. Flamholtz and Yvonne Randle" },
  { title: "Introduction to Design Thinking for UX Beginners", spine: "Design Thinking for UX", author: "Uijun Park" },
  { title: "The 6 Types of Working Genius", author: "Patrick Lencioni" },
  { title: "Practical Social Engineering", author: "Joe Gray" },
  { title: "The Art of Invisibility", author: "Kevin Mitnick with Robert Vamosi" },
  { title: "HTML & CSS", author: "Jon Duckett" },
  { title: "JavaScript & jQuery", author: "Jon Duckett" },
  { title: "PHP & MySQL", author: "Jon Duckett" },
  { title: "The Complete Website Planning Guide", spine: "Website Planning Guide", author: "Darryl King" }
];
