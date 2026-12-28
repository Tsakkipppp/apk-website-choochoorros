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
    videoUrl: "https://www.tiktok.com/@choochoorross/video/7716227762826038536",  // YouTube link or "images/promo.mp4"
    links: [       // paste full https:// links into url
      { label: "Order on WhatsApp", url: "" }, { label: "Order by Google Form", url: "" },
      { label: "Instagram", url: "www.instagram.com/choochoorross/ 
" }, { label: "TikTok", url: "www.tiktok.com/@choochoorross 
" }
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
      ["MONDAY & WEDNESDAY", "8:00 AM", "WhatsApp", "2"], ["MONDAY & WEDNESDAY", "8:00 AM", "Instagram", "1"], ["MONDAY & WEDNESDAY", "8:00 AM", "TikTok", "3"], ["TUESDAY & THURSDAY", "4 PM", "TikTok Live", "1"]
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
    startupCapital: 160,  // RM (RM20 x 8 partners)
    indirectCost: 18,     // RM, used for break-even
    partners: 8,
    // Each row: ["Item", amount]. Money going out is negative. Totals are automatic.
    statements: {
      "Cash Flow": [{
        total: "Closing cash",
        rows: [
          ["Start-up capital", 160],
          ["Cash from sales", 448],
          ["Ingredients and packaging", -238],
          ["Other expenses", -18]
        ]
      }],
      "Income Statement": [{
        total: "Net profit",
        rows: [
          ["Sales revenue", 448],
          ["Cost of goods sold", -238],
          ["Indirect costs", -18]
        ]
      }],
      "Balance Sheet": [
        {
          total: "Total assets",
          rows: [
            ["Cash", 352],
            ["Inventory", 0]
          ]
        },
        {
          total: "Total liabilities and equity",
          rows: [
            ["Liabilities", 0],
            ["Partners' capital", 160],
            ["Retained profit", 192]
          ]
        }
      ]
    }
    // Profit Distribution = Income Statement net profit ÷ partners (automatic: RM24.00 each).
  },

  risks: [ // Problem, impact, solution, future suggestion.
    [
      "Fluctuation in raw material prices",
      "Higher prices for flour, cooking oil, sugar, and chocolate increase production costs and reduce profit margins.",
      "Compare alternative suppliers, buy core ingredients in bulk when practical, and track unit costs regularly.",
      "Lock in wholesale supplier accounts and run batch-cost checks every two weeks before restocking."
    ],
    [
      "Food quality and safety consistency",
      "Inconsistent frying, improper storage, or handling issues could hurt taste, crispiness, and customer trust.",
      "Follow strict kitchen hygiene practices, use fresh ingredients, and standardize batter and portion sizes.",
      "Use a pre-dispatch quality checklist and switch to vented or insulated packaging to keep churros crisp during delivery."
    ],
    [
      "Low customer demand on certain days",
      "Slow order days can lead to unsold packs, wasted ingredients, and lower weekly revenue.",
      "Run promotional campaigns, student discounts, buy-2-extra-sauce combos, and regular TikTok/Instagram posts.",
      "Operate on a strict pre-order cut-off schedule (e.g., orders close at 4:00 PM) so batches are fried strictly to demand."
    ],
    [
      "Competition from other campus food sellers",
      "Nearby stalls, cafés, and dessert vendors may undercut prices or draw away walk-in students.",
      "Differentiate with bite-sized shareable packs, mix-and-match dips (chocolate, white chocolate, matcha), and direct dorm delivery.",
      "Introduce seasonal limited-time dip flavours and a loyalty stamp card to retain repeat residential college customers."
    ],
    [
      "Equipment failure or kitchen disruptions",
      "Broken frying tools or kitchen bottlenecks can slow down piping/frying and delay student deliveries.",
      "Maintain equipment regularly, prepare backup utensils, and keep quick-cook backup products ready.",
      "Pre-portion batter and sauces earlier in the day and schedule staggered delivery time slots across residential colleges."
    ]
  ],
  backupProducts: [
    "Mini pancakes or waffles",
    "Fried mantou or banana fritters",
    "No-cook snack cups (biscuits, pretzels, brownies)"
  ],

  conclusion: {
    wrapUp: "Choo-Choo-Rros proved to be a practical, low-overhead micro-enterprise tailored to the late-night snacking habits and budgets of UMS residential college students. By pairing RM6.50 bite-sized churros and customizable dipping flavours with digital ordering and direct campus delivery, our team achieved RM448 in gross sales and turned theory into real-world execution.",
    reflection: "Running Choo-Choo-Rros gave all eight of us hands-on experience across the full business cycle—from budgeting unit costs and break-even points to managing kitchen quality, social media promotions, and doorstep deliveries across campus. The practicum taught us how closely finance, marketing, and operations depend on each other, and how clear communication and backup plans keep a student-run venture resilient under real deadlines.",
    footer: "Prepared for Dr. Adeline Tam Lin Ying | UMS"
  }
};
