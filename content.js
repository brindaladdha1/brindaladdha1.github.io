window.portfolioContent = {
  expertise: [
    "Business & Data Analysis",
    "Market Research",
    "Stakeholder Communication",
    "Cross-functional Collaboration",
    "Data Visualization",
    "Investment Memo Development",
    "UX Research",
    "Fundraising Strategy",
    "Case Framework Development",
    "Excel Modelling"
  ],
  tools: [
    "Python", "R", "Excel", "SQL", "Tableau", "Google Analytics",
    "PowerPoint", "Canva", "GitHub", "Slack"
  ],
  experience: [
    {
      role: "Client Liaison, MSBA Practicum Project",
      company: "EY",
      location: "Winston-Salem, NC",
      dates: "Fall 2026 – Present",
      summary: [
        "Serve as client liaison for a Wake Forest MSBA consulting team partnered with EY, managing communication with the EY project sponsor and aligning deliverables with client priorities.",
        "Developing a pilot AI model aimed at improving efficiency within EY's consulting services, from scoping and data preparation through prototype evaluation.",
        "Building an AI strategy framework to guide how the pilot could be evaluated, scaled, and adopted across EY's consulting workflows."
      ]
    },
    {
      role: "Marketing (Part-Time)",
      company: "Steward",
      location: "Remote",
      dates: "May 2026 – Aug 2026",
      summary: [
        "Developed and delivered investor pitch decks for 10+ fundraising calls, translating market and product data into a compelling narrative that supported the founder’s capital-raising strategy.",
        "Designed a structured beta-testing methodology spanning 3 age groups and ~10 localities to capture cross-demographic user feedback, translating findings into a prioritized engineering roadmap.",
        "Established an analytics tracking framework (Instagram Insights + spreadsheet modelling) to measure reach, engagement, and the conversion funnel from profile visits to beta app downloads, guiding channel strategy."
      ]
    },
    {
      role: "Data Analyst and Marketing Intern",
      company: "Sonic Automotive",
      location: "Charlotte, NC",
      dates: "May 2025 – July 2025",
      summary: [
        "Analyzed inventory data across 15+ U.S. regions, identifying trends and building models that improved allocation efficiency.",
        "Led UX research with 40+ participants, translating findings into recommendations that increased test-drive bookings by 18%.",
        "Ran a large-scale usability study through an outsourced research panel (Echobox), with 200+ participants navigating Sonic Automotive's dealership websites (built on the Tactical Fleet platform) while their real-time experience was recorded.",
        "Synthesized findings into weekly reports for senior stakeholders, directly informing 3+ major business and UX decisions."
      ]
    },
    {
      role: "Research Analyst Intern",
      company: "We Founder Circle",
      location: "Mumbai, India",
      dates: "May 2024 – July 2024",
      summary: [
        "Sized and ranked 20+ early-stage investment opportunities by ROI potential, building an evaluation framework that informed $2M+ in portfolio decisions.",
        "Authored investment memos assessing 7+ opportunities across 5 industries, benchmarking KPIs (revenue, market size, growth trajectory) and partnering with cross-functional teams to structure the timeline for prospective investments."
      ]
    }
  ],
  projects: [
    {
      icon: "trend",
      title: "Risk-Based Fraud Review — Deacon Financial Services Analytics Challenge",
      categories: ["Machine Learning", "Fraud Analytics", "Storytelling"],
      dates: "MSBA Team Project, Fall 2026",
      problem: "After Deacon Financial Services launched a $200 New Money Bonus, applications grew 5x and confirmed fraud grew 7x, pushing monthly fraud costs to about 8x pre-campaign levels. DFS's legacy fraud score (AUC 0.605) auto-approved 7 in 10 confirmed frauds, while 9 in 10 applicants it sent to manual review were legitimate.",
      approach: "Built a 15-signal logistic regression (selected from 47 candidates via VIF screening and cross-validated backward selection) trained on 174K applications and tested out-of-time on Aug–Sep 2026. Designed a policy that flags the riskiest 12% for triage and review and holds the bonus on risky accounts, with sensitivity analysis, a fair-lending check, and a four-step rollout plan. Built the storyboard for the team's final presentation to the steering committee.",
      tools: ["Python", "Logistic Regression", "Out-of-Time Validation", "Cost-Benefit Modelling", "Data Storytelling"],
      link: "writing/Team_10_DFS_Fraud_Review.pdf",
      linkLabel: "View the final deck →",
      metrics: [
        { value: "0.864", label: "AUC vs. 0.605 for DFS's current model" },
        { value: "~$3M", label: "Estimated annual savings, with half the manual reviews" }
      ]
    },
    {
      icon: "chart",
      title: "Gridline Motorsport 2027 Product Review Dashboard",
      categories: ["Dashboard", "Sports Analytics", "Streamlit"],
      dates: "MSBA Team Project, Fall 2026",
      problem: "Gridline's Head of Product had to choose which F1 data package to build next: a qualifying package or a race-day package covering pit stops and reliability. Both camps were arguing from anecdotes, and the numbers had to match the official championship standings.",
      approach: "Built an interactive Streamlit dashboard on the Gridline database for the December 14 product review. It tests whether starting position decides the finish, whether reliability still matters, whether faster pit stops lead to better results, and how concentrated and lasting team success is, to show which teams are the real market.",
      tools: ["Python", "Streamlit", "SQL", "Data Visualization"],
      link: "https://forest-team-10-gridline-motorsports.streamlit.app",
      linkLabel: "View the live dashboard →",
      metrics: [
        { value: "4", label: "Business questions answered for the product review" },
        { value: "2", label: "Data packages compared: qualifying vs. race-day" }
      ]
    },
    {
      icon: "chart",
      title: "Diamond Price Analytics",
      categories: ["Statistics", "GitHub"],
      dates: "MSBA Coursework, 2026",
      problem: "Needed a rigorous, real-dataset application of core statistical methods as part of Wake Forest's MSBA statistics sequence.",
      approach: "Worked with a team to analyze what drives diamond pricing, structured assignment-by-assignment: descriptive statistics and visualization, probability and distribution analysis, confidence intervals and hypothesis testing, and regression modeling. Independently maintained a dated decision log documenting the analytical choices behind each stage.",
      tools: ["Descriptive Statistics", "Hypothesis Testing", "Regression", "Decision Log"],
      githubUrl: "https://github.com/brindaladdha1/diamond-price-analytics",
      metrics: [
        { value: "6", label: "Assignments: dataset through regression" },
        { value: "Team", label: "Project with individual decision log" }
      ]
    },
    {
      icon: "target",
      title: "KPMG Digital Accessibility Case Competition",
      categories: ["Consulting", "Strategy"],
      dates: "March 2024",
      problem: "Underbanked populations in the U.S. face structural digital accessibility barriers with no clear resolution framework, a gap that's drawn increasing regulatory and market attention as financial institutions push more services online.",
      approach: "Led a team through a full case framework as Team Lead, developing 10 actionable recommendations and presenting findings to industry professionals.",
      tools: ["Case Framework Development", "Team Leadership", "Presentation"],
      link: "https://canva.link/kv6kbgdhebyoisj",
      linkLabel: "View case competition deck →",
      metrics: [
        { value: "2nd", label: "Place out of ~30 teams" },
        { value: "10", label: "Actionable recommendations delivered" }
      ]
    },
    {
      icon: "route",
      title: "Sonic Automotive Inventory & UX Research",
      categories: ["Data Analysis", "UX Research"],
      dates: "Summer 2025",
      problem: "Inconsistent inventory allocation across regions, and unclear drivers behind test-drive drop-off across Sonic's dealership websites (built on the Tactical Fleet platform) — at a time when dealer groups are competing harder than ever for digital-first car buyers who research and shortlist entirely online before ever visiting a lot.",
      approach: "Ran a large-scale usability study through an outsourced research panel (Echobox), having 200+ participants navigate Sonic Automotive's dealership websites while recording their real-time experience; synthesized the findings, alongside a smaller 40-participant follow-up study, into per-branch UX recommendations. Separately analyzed inventory data across 15+ regions to surface allocation trends and improve efficiency.",
      tools: ["UX Audit", "Usability Testing", "Excel Modelling", "Stakeholder Reporting"],
      metrics: [
        { value: "+18%", label: "Increase in test-drive bookings" },
        { value: "200+", label: "Participants in outsourced usability study" }
      ]
    },
    {
      icon: "spark",
      title: "Steward Fundraising & Beta Program",
      categories: ["Marketing", "Growth"],
      dates: "2026",
      problem: "An early-stage founder needed a fundraising narrative and structured, cross-demographic user feedback to prioritize the product roadmap.",
      approach: "Built and delivered investor pitch decks for 10+ calls, designed a beta-testing methodology across 3 age groups and ~10 localities, and stood up an analytics tracking framework (Instagram Insights + spreadsheet modelling) covering the full conversion funnel from profile visits to beta app downloads.",
      tools: ["Pitch Development", "Analytics Tracking", "Fundraising Strategy"],
      metrics: [
        { value: "10+", label: "Investor pitch calls supported" },
        { value: "3", label: "Age groups tested across ~10 localities" }
      ]
    },
    {
      icon: "honey",
      title: "Hive & Home Honey Co.",
      categories: ["Entrepreneurship", "Summer Project"],
      dates: "Summer Project",
      problem: "A backyard apiary at home left us with 50–60kg of surplus honey and no existing sales channel.",
      approach: "Co-founded and ran a small direct-to-consumer honey business with my mom: sourced jars and packaging, set pricing, and sold the full harvest through local and word-of-mouth channels over one summer.",
      tools: ["Pricing", "Packaging", "Direct-to-Consumer Sales"],
      metrics: [
        { value: "50–60kg", label: "Honey harvested and sold out" },
        { value: "$200", label: "Profit from a self-funded summer venture" }
      ]
    }
  ],
  writing: [
    {
      title: "Targeted Advertising: Value or Manipulation? A Joint Recommendation",
      type: "Joint Paper with Arham Ahanaf — BAN 6010, Wake Forest University",
      date: "December 2026",
      blurb: "Weighed two opposing positions on algorithmic ad targeting through utilitarian, justice, Kantian, and data-stewardship lenses, arguing that intent-based targeting creates real value while targeting based on inferred emotional or financial vulnerability fails every framework. Recommended a policy that keeps targeted ads legal but bans vulnerability targeting, requires meaningful consent and ad-level transparency, and treats data holders as stewards.",
      fileUrl: "writing/Joint_Final_Paper.docx",
      fileLabel: "Read the full paper →"
    },
    {
      title: "Bollywood as a Tool of Political Messaging in Contemporary India",
      type: "Term Paper — POL 241, Wake Forest University",
      date: "April 2026",
      blurb: "Analyzed how Bollywood cinema functions as a subtle but powerful medium of political messaging, tracing its evolution from post-independence nation-building narratives to the contemporary nationalist wave (Uri: The Surgical Strike, The Kashmir Files), alongside the Indian state's growing engagement with the film industry.",
      fileUrl: "writing/POL%20241%20paper.pdf",
      fileLabel: "Read the full paper →"
    },
    {
      title: "HarborPoint Concierge — Capstone Deliverable",
      type: "Marketing Capstone (COM 162) — Wake Forest University, Team Project",
      date: "Fall 2025",
      blurb: "Led market research, brand positioning, and channel strategy for HarborPoint, a caregiver concierge service, as part of a 5-person team — translating PESTEL/SWOT and target-audience research into a full go-to-market plan, including creative concepts, a 4-phase launch roadmap, and a $4.2M paid media budget allocation.",
      fileUrl: "writing/Capstone%20Delieverable%20Submission.pptx",
      fileLabel: "View the deck →"
    },
    {
      title: "Media Bias and the Citizenship Amendment Act: An Analysis of Indian News Coverage",
      type: "Term Paper — COM 336, Information Rhetoric, Wake Forest University",
      date: "May 2025",
      blurb: "Examined how Indian mainstream and independent news outlets framed coverage of the 2019–2020 CAA protests, analyzing patterns of pro-government bias, the suppression of independent journalism, and the role of social media in amplifying polarized narratives.",
      fileUrl: "writing/336-%20term%20paper-%20FINAL%20DRAFT..docx",
      fileLabel: "Read the full paper →"
    },
    {
      title: "Big Data in Politics",
      type: "Research Presentation — Wake Forest University",
      date: "November 2023",
      blurb: "Presented on data-driven campaigning: voter micro-targeting, predictive election modeling, and contrasting case studies (the DNC's Project Narwhal vs. the Cambridge Analytica scandal).",
      fileUrl: "writing/Big%20Data%20in%20Politics.pptx",
      fileLabel: "View the slides →"
    },
    {
      title: "Big Data in Personalized Medicine",
      type: "Research Paper — Wake Forest University",
      date: "November 2023",
      blurb: "Reviewed how large-scale molecular and clinical data is reshaping personalized treatment, and the computational and ethical challenges that come with it.",
      fileUrl: "writing/Big%20Data%20and%20Personalised%20Medicine.docx",
      fileLabel: "Read the full paper →"
    },
    {
      title: "Cybersecurity in Fintech",
      type: "Research Presentation — Wake Forest University",
      date: "November 2023",
      blurb: "Examined the escalating cyber threat landscape facing fintech firms (drawing on the 2019 Capital One breach), regulatory requirements like GLBA, PCI-DSS, and GDPR, and frameworks for building cyber resilience through governance, advanced technologies, and third-party risk management.",
      fileUrl: "writing/CyberSecurity%20in%20Fintech.pptx",
      fileLabel: "View the slides →"
    },
    {
      title: "BMI Change: Boarding School vs. Home",
      type: "IB Mathematics IA — Analysis & Approaches SL",
      date: "March 2023",
      blurb: "Applied a paired t-test, Q-Q plots, and normal distribution testing to self-collected data investigating how routine affects body weight.",
      fileUrl: "writing/Final%20FINAL%20Turn%20it%20in-%20Math%20IA-%20Brinda%20Laddha.pdf",
      fileLabel: "Read the full paper →"
    },
    {
      title: "Conflict and Identity in Persepolis",
      type: "IB Higher Level Essay — English A: Literature",
      date: "March 2023",
      blurb: "Analysis of how political upheaval in 1980s Iran shapes Marji's coming-of-age in Marjane Satrapi's graphic memoir.",
      fileUrl: "writing/HLE%20final%20IBIS%20upload.pdf",
      fileLabel: "Read the full paper →"
    },
    {
      title: "Conflict and Identity in The Palace of Illusions",
      type: "IB Extended Essay — English A",
      date: "February 2023",
      blurb: "3,900-word close reading of Chitra Banerjee Divakaruni's retelling of the Mahabharata, examining how internal and external conflict shape Panchali's evolving sense of self.",
      fileUrl: "writing/EE-%20final%20upload%20IBIS.pdf",
      fileLabel: "Read the full paper →"
    },
    {
      title: "Salt Concentration & Plant Growth",
      type: "IB Biology Internal Assessment",
      date: "February 2023",
      blurb: "Designed and ran a controlled experiment testing how MgSO₄ concentration affects root and shoot growth in green gram plants, with statistical hypothesis testing.",
      fileUrl: "writing/BIO%20IA-21st%20feb.docx",
      fileLabel: "Read the full paper →"
    },
    {
      title: "Knowledge in “Bubbles”",
      type: "IB Theory of Knowledge Essay",
      date: "February 2023",
      blurb: "Examined whether selective exposure to information changes the validity of knowledge claims, using history and the natural sciences as case studies.",
      fileUrl: "writing/TOK%20essay%20IBIS%20upload%20.pdf",
      fileLabel: "Read the full paper →"
    }
  ],
  leadership: [
    {
      role: "Founder",
      org: "Siya Foundation",
      location: "India",
      dates: "May 2020 – Present",
      link: "https://www.instagram.com/siya.foundation/",
      linkLabel: "@siya.foundation",
      bullets: [
        "Founded and run an organization providing menstrual health and hygiene access to underprivileged women across India.",
        "Crowdfunded $10,000+, funding health kits distributed to women across India.",
        "Designed and launched an automated, remote-managed volunteer program: applicants fill out a form, are reviewed by a India-based team member, then independently crowdfund and assemble their own kits to earn certification.",
        "Grew a network of 20+ volunteers across India, reaching 500+ women, with a growing following on Instagram."
      ]
    },
    {
      role: "Staff Member, Benson University Staff",
      org: "Wake Forest University",
      location: "Winston-Salem, NC",
      dates: "May 2025 – May 2026",
      bullets: [
        "Oversaw the Fireside Crew, keeping day-to-day operations in Wake Forest's fireside gathering space running smoothly.",
        "Managed scheduling and on-the-ground logistics, requiring consistent reliability and organization."
      ]
    },
    {
      role: "Resident Advisor",
      org: "Wake Forest University",
      location: "Winston-Salem, NC",
      dates: "May 2024 – May 2025",
      bullets: [
        "Planned and ran community-building events for residents throughout the year.",
        "Shared on-call duty rotations as part of an RA team, responding to resident needs and incidents in real time.",
        "Built relationships with residents to foster a supportive, inclusive living environment."
      ]
    },
    {
      role: "House Captain & Student Council Prefect",
      org: "The International School Bangalore (TISB)",
      location: "Bangalore, India",
      dates: "2022 – 2023",
      bullets: [
        "Elected House Captain and Student Council Prefect, representing student interests and school spirit initiatives.",
        "Served as Team Manager for JGBA, the school's basketball league, building team rapport and strategy that helped the team compete for the cup.",
        "Organized community-building events (dance parties, bonfire evenings, talent shows) to strengthen school-wide camaraderie."
      ]
    }
  ]
};
