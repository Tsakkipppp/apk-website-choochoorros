/* CHOO-CHOO-RROS: EDIT THIS FILE ONLY.
   - Change text between "quotes". Keep the commas and brackets.
   - [TODO] = information still needed. [DRAFT] = suggested wording, please confirm.
   - Numbers have no quotes. null = not available yet (shows as [TODO]).
   - Images: put files in an "images" folder, then write "images/photo.jpg". */
const todoMember = (name, role, team, duty) => ({
  name, role, team, duty,
  matric: "[TODO]",
  contributions: "[TODO] Key contributions",
  impact: "[TODO] Measurable result (packs sold, posts made, orders delivered...)",
  reflection: "[TODO] One or two sentences in your own words",
  photo: ""   // e.g. "images/proof-name.jpg"
});

window.SITE_CONFIG = {
  brand: { name: "Choo-Choo-Rros", subtitle: "Bite-Size Churros & Dips", tagline: "Delicious Connections", logo: "" /* "images/logo.png" */,
    course: "UW00302 Asas Pembudayaan dan Keusahawanan, Semester 1, 2026/2027" },

  hero: {
    intro: "A student-led micro-enterprise at Universiti Malaysia Sabah serving bite-sized churros with dips, made for sharing.",
    alert: "Warning! Fresh bite-sized churros incoming.",
    videoUrl: "",  // YouTube link or "images/promo.mp4"
    links: [       // paste full https:// links into url
      { label: "Order on WhatsApp", url: "" }, { label: "Order by Google Form", url: "" },
      { label: "Instagram", url: "" }, { label: "TikTok", url: "" }
    ]
  },

  about: {
    background: "Choo-Choo-Rros is a student micro-enterprise selling bite-sized churros with a choice of dips to the UMS campus community.",
    ownership: "Equal partnership of 8 students.",
    vision: "[DRAFT] To be a favourite shareable snack that connects students on campus.",
    mission: "[DRAFT] To serve tasty, affordable churros with customisable dips and convenient campus delivery.",
    objectives: [
      "Reach RM1,000 gross sales (154 packs at RM6.50) by the end of the semester.",
      "Reach 150 followers across all platforms by the end of the semester."
    ],
    problem: "[DRAFT] Students want an affordable, shareable snack without leaving campus.",
    solution: "[DRAFT] Bite-sized churro packs with a choice of dips, delivered around campus."
  },

  // team: "Management", "Finance", "Marketing" or "Operations". Duties are drafts.
  individualAchievements: [
    todoMember("Nurul Natasha", "General Manager", "Management", "[DRAFT] Leads the team, plans and coordinates all departments."),
    todoMember("Tsaqif Naufal", "Finance & Admin Manager", "Finance", "[DRAFT] Keeps accounts, records and reports."),
    todoMember("Siti Qhainur Akma", "Marketing Manager", "Marketing", "[DRAFT] Plans promotions and brand content."),
    todoMember("Navaniyaa Balan", "Marketing Executive", "Marketing", "[DRAFT] Produces and posts content, replies to customers."),
    todoMember("Daniela Nadya", "Operations Manager", "Operations", "[DRAFT] Plans production, stock and quality."),
    todoMember("Verity Veritinus", "Production", "Operations", "[DRAFT] Prepares and packs churros and dips."),
    todoMember("Muhammad Isyraf", "Logistics", "Operations", "[DRAFT] Handles delivery and collection."),
    todoMember("Shafie", "Logistics", "Operations", "[DRAFT] Handles delivery and collection.")
  ],

  products: {
    description: "Up to 20 bite-sized churros per pack.",
    usp: ["Bite-sized and shareable", "Customisable dips", "Affordable campus delivery"],
    priceNote: "Price range RM5.00 to RM6.50. [TODO] Confirm which packs sell below RM6.50.",
    // cost = cost per pack; price = selling price
    menu: [
      { name: "Chocolate", color: "#4A2C2A", price: 6.50, cost: 4.65, photo: "" },
      { name: "White Chocolate", color: "#F5EFE6", price: 6.50, cost: 4.97, photo: "" },
      { name: "Matcha", color: "#4F7942", price: 6.50, cost: 4.33, photo: "" }
    ]
  },

  marketing: {
    channels: ["Online: WhatsApp groups, Google Forms, Instagram, TikTok", "Offline: direct dorm outreach"],
    schedule: [ // Day, time, platform, promotions per week
      ["[TODO]", "[TODO]", "WhatsApp", "[TODO]"], ["[TODO]", "[TODO]", "Instagram", "[TODO]"], ["[TODO]", "[TODO]", "TikTok", "[TODO]"]
    ],
    evidence: [{ caption: "Promotional poster", src: "" }, { caption: "Post screenshot", src: "" }, { caption: "Video reel cover", src: "" }]
  },

  achievements: {
    salesTarget: 1000, salesActual: null,       // RM
    followerTarget: 150, followerActual: null,  // all platforms combined
    goEcommerceRecord: "[TODO] Go-Ecommerce sales summary", goEcommerceLink: "",
    engagement: { likes: null, comments: null, shares: null, followers: null },
    survey: ["21 respondents", "85.7% interested in COD or delivery", "100% put taste as a priority"],
    evidence: [{ caption: "Survey results", src: "" }, { caption: "Customer feedback", src: "" }, { caption: "Sales record", src: "" }]
  },

  finance: {
    startupCapital: null,  // RM
    indirectCost: 18,      // RM, used for break-even
    partners: 8,
    // Each row: ["Item", amount]. Money going out is negative. Totals are automatic.
    statements: {
      "Cash Flow": [{ total: "Closing cash", rows: [["Start-up capital", null], ["Cash from sales", null], ["Ingredients and packaging", null], ["Other expenses", null]] }],
      "Income Statement": [{ total: "Net profit", rows: [["Sales revenue", null], ["Cost of goods sold", null], ["Indirect costs", -18]] }],
      "Balance Sheet": [
        { total: "Total assets", rows: [["Cash", null], ["Inventory", null]] },
        { total: "Total liabilities and equity", rows: [["Liabilities", null], ["Partners' capital", null], ["Retained profit", null]] }
      ]
    }
    // Profit Distribution = Income Statement net profit ÷ partners (automatic).
  },

  risks: [ // Problem, impact, solution, future suggestion. Replace the examples with real cases.
    ["[TODO] Problem 1", "[TODO]", "[TODO]", "[TODO]"],
    ["[TODO] Problem 2", "[TODO]", "[TODO]", "[TODO]"]
  ],
  backupProducts: ["Mini pancakes or waffles", "Fried mantou or banana fritters", "No-cook snack cups"],

  conclusion: {
    wrapUp: "[DRAFT] Choo-Choo-Rros gave our team hands-on practice in running a small business, from costing to delivery.",
    reflection: "[TODO] Overall team reflection",
    archive: [{ label: "Evidence folder", url: "" }],
    footer: "Prepared for Dr. Adeline Tam Lin Ying | UMS"
  }
};
