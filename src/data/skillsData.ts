// Enhanced skills data with industry relevance and trending insights
export interface Skill {
  id: number;
  name: string;
  description: string;
  estimatedTime: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  resources: string[];
  industryRelevance: {
    points: string[];
    demandLevel: 'High' | 'Very High' | 'Critical';
  };
  trendingInsights: {
    badge: string;
    insight: string;
    growthStat?: string;
  };
}

export interface RoleSkills {
  [key: string]: Skill[];
}

export const skillsData: RoleSkills = {
  pm: [
    {
      id: 1,
      name: "User Story Writing",
      description: "Learn to write clear, actionable user stories that drive development",
      estimatedTime: "3-4 hours",
      difficulty: "Beginner",
      resources: ["Article: User Story Best Practices", "Template: Story Writing Framework"],
      industryRelevance: {
        points: [
          "95% of Agile teams use user stories as their primary requirement format",
          "Product roles at top tech companies require strong story writing skills"
        ],
        demandLevel: "Very High"
      },
      trendingInsights: {
        badge: "🔥 Essential",
        insight: "Featured in 89% of Product Manager job descriptions this year",
        growthStat: "Demand grew 34% in 2024"
      }
    },
    {
      id: 2,
      name: "Market Research Fundamentals",
      description: "Conduct effective market research to inform product decisions",
      estimatedTime: "4-5 hours",
      difficulty: "Beginner",
      resources: ["Guide: Research Methods", "Tool: Survey Templates"],
      industryRelevance: {
        points: [
          "80% of successful product launches start with solid market research",
          "Top startups highlight customer surveys as their #1 growth lever"
        ],
        demandLevel: "High"
      },
      trendingInsights: {
        badge: "📈 Growing",
        insight: "Customer research skills mentioned in 67% more PM roles than last year",
        growthStat: "25% growth in demand"
      }
    },
    {
      id: 3,
      name: "Product Roadmapping",
      description: "Create strategic roadmaps that align teams and stakeholders",
      estimatedTime: "5-6 hours",
      difficulty: "Intermediate",
      resources: ["Framework: Roadmap Planning", "Case Study: Successful Roadmaps"],
      industryRelevance: {
        points: [
          "Strategic roadmapping is the #2 most valued PM skill according to hiring managers",
          "Companies with clear roadmaps are 2.5x more likely to hit their targets"
        ],
        demandLevel: "Critical"
      },
      trendingInsights: {
        badge: "⭐ In-Demand",
        insight: "Roadmapping tools usage increased 156% among product teams",
        growthStat: "Critical skill for 2025"
      }
    },
    {
      id: 4,
      name: "Stakeholder Management",
      description: "Build relationships and manage expectations across teams",
      estimatedTime: "4-5 hours",
      difficulty: "Intermediate",
      resources: ["Workshop: Communication Skills", "Playbook: Stakeholder Mapping"],
      industryRelevance: {
        points: [
          "Poor stakeholder management causes 57% of project failures",
          "Senior PM roles require proven stakeholder alignment experience"
        ],
        demandLevel: "Very High"
      },
      trendingInsights: {
        badge: "🚀 Rising",
        insight: "Cross-functional collaboration skills up 43% in job requirements",
        growthStat: "Top 3 PM skill for 2025"
      }
    },
    {
      id: 5,
      name: "Data-Driven Decision Making",
      description: "Use analytics and metrics to guide product strategy",
      estimatedTime: "6-7 hours",
      difficulty: "Advanced",
      resources: ["Course: Product Analytics", "Tool: Metrics Dashboard Setup"],
      industryRelevance: {
        points: [
          "Data-driven PMs are promoted 40% faster than their peers",
          "Analytics skills required in 92% of senior product roles"
        ],
        demandLevel: "Critical"
      },
      trendingInsights: {
        badge: "🔥 Hot",
        insight: "Product analytics expertise is the fastest-growing PM requirement",
        growthStat: "67% increase in demand"
      }
    }
  ],
  da: [
    {
      id: 1,
      name: "SQL Fundamentals",
      description: "Master basic SQL queries for data extraction and analysis",
      estimatedTime: "5-6 hours",
      difficulty: "Beginner",
      resources: ["Interactive Course: SQL Basics", "Practice: Query Exercises"],
      industryRelevance: {
        points: [
          "SQL is required in 85% of data analyst job postings",
          "Data professionals with SQL skills earn 23% more on average"
        ],
        demandLevel: "Critical"
      },
      trendingInsights: {
        badge: "💎 Essential",
        insight: "SQL remains the #1 most requested data skill across all industries",
        growthStat: "Universal requirement"
      }
    },
    {
      id: 2,
      name: "Excel/Spreadsheet Mastery",
      description: "Advanced spreadsheet techniques for data manipulation",
      estimatedTime: "4-5 hours",
      difficulty: "Beginner",
      resources: ["Tutorial: Advanced Excel", "Template: Analysis Workbooks"],
      industryRelevance: {
        points: [
          "Excel proficiency expected in 78% of business analyst roles",
          "Advanced Excel users complete data tasks 3x faster"
        ],
        demandLevel: "Very High"
      },
      trendingInsights: {
        badge: "📊 Stable",
        insight: "Excel skills remain foundational despite new tools emerging",
        growthStat: "Consistent demand"
      }
    },
    {
      id: 3,
      name: "Data Visualization",
      description: "Create compelling charts and dashboards to tell data stories",
      estimatedTime: "5-6 hours",
      difficulty: "Intermediate",
      resources: ["Tool: Tableau/Power BI Basics", "Guide: Visualization Best Practices"],
      industryRelevance: {
        points: [
          "Data visualization skills mentioned in 71% of analyst job descriptions",
          "Visual storytelling increases data adoption by 65% in organizations"
        ],
        demandLevel: "Very High"
      },
      trendingInsights: {
        badge: "📈 Growing",
        insight: "Tableau and Power BI certifications saw 89% increase in job mentions",
        growthStat: "45% growth in 2024"
      }
    },
    {
      id: 4,
      name: "Statistical Analysis",
      description: "Apply statistical methods to derive insights from data",
      estimatedTime: "6-7 hours",
      difficulty: "Intermediate",
      resources: ["Course: Statistics for Analysts", "Practice: Real Dataset Analysis"],
      industryRelevance: {
        points: [
          "Statistical literacy required for 68% of senior analyst positions",
          "Companies using statistical analysis see 19% better decision outcomes"
        ],
        demandLevel: "High"
      },
      trendingInsights: {
        badge: "🔬 Scientific",
        insight: "Statistical modeling skills up 52% in data job requirements",
        growthStat: "High-value skill"
      }
    },
    {
      id: 5,
      name: "Business Intelligence",
      description: "Build automated reporting systems and KPI dashboards",
      estimatedTime: "7-8 hours",
      difficulty: "Advanced",
      resources: ["Project: BI Dashboard Creation", "Framework: KPI Selection"],
      industryRelevance: {
        points: [
          "BI specialists earn 31% more than general data analysts",
          "Automated reporting reduces manual work by 75% in data teams"
        ],
        demandLevel: "Critical"
      },
      trendingInsights: {
        badge: "🚀 Booming",
        insight: "BI and dashboard skills are the fastest-growing in data analytics",
        growthStat: "78% increase in demand"
      }
    }
  ],
  ux: [
    {
      id: 1,
      name: "User Research Methods",
      description: "Learn to conduct interviews, surveys, and usability tests",
      estimatedTime: "4-5 hours",
      difficulty: "Beginner",
      resources: ["Guide: Research Planning", "Template: Interview Scripts"],
      industryRelevance: {
        points: [
          "User research skills required in 82% of UX designer job postings",
          "Research-driven designs have 67% higher user satisfaction scores"
        ],
        demandLevel: "Critical"
      },
      trendingInsights: {
        badge: "🔍 Core",
        insight: "User research is the most valued UX skill by hiring managers",
        growthStat: "Foundation skill"
      }
    },
    {
      id: 2,
      name: "Wireframing & Prototyping",
      description: "Create low and high-fidelity prototypes using design tools",
      estimatedTime: "5-6 hours",
      difficulty: "Beginner",
      resources: ["Tool: Figma Basics", "Exercise: Mobile App Wireframes"],
      industryRelevance: {
        points: [
          "Prototyping skills mentioned in 91% of UX job descriptions",
          "Teams using prototypes reduce development time by 33%"
        ],
        demandLevel: "Critical"
      },
      trendingInsights: {
        badge: "🎨 Essential",
        insight: "Figma proficiency now expected in 94% of design roles",
        growthStat: "Industry standard"
      }
    },
    {
      id: 3,
      name: "Information Architecture",
      description: "Structure content and navigation for optimal user experience",
      estimatedTime: "4-5 hours",
      difficulty: "Intermediate",
      resources: ["Workshop: Card Sorting", "Framework: Site Mapping"],
      industryRelevance: {
        points: [
          "IA skills differentiate senior UX designers from junior ones",
          "Good information architecture improves task completion by 58%"
        ],
        demandLevel: "High"
      },
      trendingInsights: {
        badge: "🏗️ Structural",
        insight: "IA expertise increasingly valued as digital products grow complex",
        growthStat: "Senior-level skill"
      }
    },
    {
      id: 4,
      name: "Visual Design Principles",
      description: "Apply color, typography, and layout principles effectively",
      estimatedTime: "5-6 hours",
      difficulty: "Intermediate",
      resources: ["Course: Design Fundamentals", "Practice: Style Guide Creation"],
      industryRelevance: {
        points: [
          "Visual design skills required in 76% of UX/UI hybrid roles",
          "Strong visual design increases user engagement by 42%"
        ],
        demandLevel: "Very High"
      },
      trendingInsights: {
        badge: "🎯 Versatile",
        insight: "UX designers with visual skills are 2.3x more likely to get hired",
        growthStat: "Hybrid skill advantage"
      }
    },
    {
      id: 5,
      name: "Usability Testing",
      description: "Plan, conduct, and analyze user testing sessions",
      estimatedTime: "6-7 hours",
      difficulty: "Advanced",
      resources: ["Lab: Testing Setup", "Analysis: Results Interpretation"],
      industryRelevance: {
        points: [
          "Usability testing expertise required for 69% of senior UX roles",
          "Products with regular usability testing see 85% fewer user complaints"
        ],
        demandLevel: "Very High"
      },
      trendingInsights: {
        badge: "🧪 Advanced",
        insight: "Remote usability testing skills surged 127% post-pandemic",
        growthStat: "High-impact skill"
      }
    }
  ],
  se: [
    {
      id: 1,
      name: "Version Control (Git)",
      description: "Master Git workflows for collaborative software development",
      estimatedTime: "3-4 hours",
      difficulty: "Beginner",
      resources: ["Interactive: Git Tutorial", "Cheatsheet: Common Commands"],
      industryRelevance: {
        points: [
          "Git proficiency required in 97% of software engineering positions",
          "Version control knowledge is the #1 technical screening criteria"
        ],
        demandLevel: "Critical"
      },
      trendingInsights: {
        badge: "⚡ Fundamental",
        insight: "Git remains the universal standard for code collaboration",
        growthStat: "Universal requirement"
      }
    },
    {
      id: 2,
      name: "Programming Fundamentals",
      description: "Core programming concepts and problem-solving techniques",
      estimatedTime: "8-10 hours",
      difficulty: "Beginner",
      resources: ["Course: Algorithm Basics", "Practice: Coding Challenges"],
      industryRelevance: {
        points: [
          "Strong programming fundamentals predict 73% of job performance",
          "Algorithm knowledge tested in 89% of technical interviews"
        ],
        demandLevel: "Critical"
      },
      trendingInsights: {
        badge: "🧠 Core",
        insight: "Problem-solving skills are the top predictor of engineering success",
        growthStat: "Timeless foundation"
      }
    },
    {
      id: 3,
      name: "Web Development Basics",
      description: "HTML, CSS, and JavaScript fundamentals for web applications",
      estimatedTime: "10-12 hours",
      difficulty: "Intermediate",
      resources: ["Project: Personal Website", "Reference: Web Standards"],
      industryRelevance: {
        points: [
          "Web development skills needed in 84% of frontend engineering roles",
          "Full-stack developers with web fundamentals earn 28% more"
        ],
        demandLevel: "Very High"
      },
      trendingInsights: {
        badge: "🌐 Evergreen",
        insight: "Web technologies continue to dominate software development",
        growthStat: "Consistent high demand"
      }
    },
    {
      id: 4,
      name: "Database Design",
      description: "Design efficient database schemas and write optimized queries",
      estimatedTime: "6-8 hours",
      difficulty: "Intermediate",
      resources: ["Tutorial: Database Modeling", "Exercise: Schema Design"],
      industryRelevance: {
        points: [
          "Database skills mentioned in 71% of backend engineering jobs",
          "Proper database design prevents 80% of performance issues"
        ],
        demandLevel: "High"
      },
      trendingInsights: {
        badge: "🗄️ Backend",
        insight: "Database expertise increasingly valuable as data volumes grow",
        growthStat: "Growing importance"
      }
    },
    {
      id: 5,
      name: "System Architecture",
      description: "Design scalable systems and understand distributed computing",
      estimatedTime: "8-10 hours",
      difficulty: "Advanced",
      resources: ["Case Study: System Design", "Workshop: Architecture Patterns"],
      industryRelevance: {
        points: [
          "System design skills required for 91% of senior engineering roles",
          "Architects with system design expertise earn 45% more than peers"
        ],
        demandLevel: "Critical"
      },
      trendingInsights: {
        badge: "🏛️ Senior",
        insight: "System architecture is the fastest path to senior engineering roles",
        growthStat: "Career accelerator"
      }
    }
  ],
  dm: [
    {
      id: 1,
      name: "Digital Marketing Strategy",
      description: "Develop comprehensive digital marketing strategies and campaigns",
      estimatedTime: "4-5 hours",
      difficulty: "Beginner",
      resources: ["Framework: Marketing Planning", "Case Study: Successful Campaigns"],
      industryRelevance: {
        points: [
          "Strategic thinking required in 88% of marketing manager positions",
          "Companies with documented strategies are 313% more likely to succeed"
        ],
        demandLevel: "Critical"
      },
      trendingInsights: {
        badge: "📋 Strategic",
        insight: "Multi-channel strategy skills up 67% in marketing job requirements",
        growthStat: "Foundation for growth"
      }
    },
    {
      id: 2,
      name: "Social Media Marketing",
      description: "Create engaging content and manage social media presence",
      estimatedTime: "3-4 hours",
      difficulty: "Beginner",
      resources: ["Guide: Platform Best Practices", "Tool: Content Calendar"],
      industryRelevance: {
        points: [
          "Social media skills mentioned in 79% of digital marketing roles",
          "Social media marketing generates 3x more leads than traditional methods"
        ],
        demandLevel: "Very High"
      },
      trendingInsights: {
        badge: "📱 Essential",
        insight: "TikTok and Instagram marketing expertise saw 156% growth in demand",
        growthStat: "Platform evolution"
      }
    },
    {
      id: 3,
      name: "SEO & Content Marketing",
      description: "Optimize content for search engines and drive organic traffic",
      estimatedTime: "5-6 hours",
      difficulty: "Intermediate",
      resources: ["Course: SEO Fundamentals", "Tool: Keyword Research"],
      industryRelevance: {
        points: [
          "SEO knowledge required in 73% of content marketing positions",
          "Organic search drives 53% of all website traffic globally"
        ],
        demandLevel: "Very High"
      },
      trendingInsights: {
        badge: "🔍 Organic",
        insight: "AI-assisted SEO and content optimization tools growing rapidly",
        growthStat: "Evolving with AI"
      }
    },
    {
      id: 4,
      name: "Paid Advertising (PPC)",
      description: "Create and optimize paid advertising campaigns across platforms",
      estimatedTime: "6-7 hours",
      difficulty: "Intermediate",
      resources: ["Workshop: Google Ads", "Guide: Campaign Optimization"],
      industryRelevance: {
        points: [
          "PPC skills mentioned in 82% of performance marketing roles",
          "Businesses make $2 for every $1 spent on Google Ads on average"
        ],
        demandLevel: "High"
      },
      trendingInsights: {
        badge: "💰 ROI",
        insight: "Cross-platform PPC management skills in highest demand",
        growthStat: "Performance focus"
      }
    },
    {
      id: 5,
      name: "Marketing Analytics",
      description: "Measure campaign performance and optimize marketing ROI",
      estimatedTime: "5-6 hours",
      difficulty: "Advanced",
      resources: ["Tool: Google Analytics Setup", "Dashboard: Marketing Metrics"],
      industryRelevance: {
        points: [
          "Analytics skills required in 86% of senior marketing positions",
          "Data-driven marketers are 6x more likely to be profitable year-over-year"
        ],
        demandLevel: "Critical"
      },
      trendingInsights: {
        badge: "📊 Data",
        insight: "Marketing attribution and analytics expertise is the top growth area",
        growthStat: "Critical for 2025"
      }
    }
  ],
  ds: [
    {
      id: 1,
      name: "Python for Data Science",
      description: "Learn Python programming with focus on data manipulation libraries",
      estimatedTime: "8-10 hours",
      difficulty: "Beginner",
      resources: ["Course: Python Basics", "Library: Pandas Tutorial"],
      industryRelevance: {
        points: [
          "Python required in 89% of data scientist job postings",
          "Python data scientists earn 22% more than R-focused peers"
        ],
        demandLevel: "Critical"
      },
      trendingInsights: {
        badge: "🐍 Dominant",
        insight: "Python remains the #1 programming language for data science",
        growthStat: "Market leader"
      }
    },
    {
      id: 2,
      name: "Statistical Modeling",
      description: "Apply statistical models to solve real-world data problems",
      estimatedTime: "6-8 hours",
      difficulty: "Intermediate",
      resources: ["Course: Statistics Review", "Practice: Model Building"],
      industryRelevance: {
        points: [
          "Statistical modeling skills required in 76% of data science roles",
          "Strong statistics background predicts 68% of DS job performance"
        ],
        demandLevel: "Very High"
      },
      trendingInsights: {
        badge: "📈 Foundation",
        insight: "Classical statistics experiencing renaissance alongside AI/ML",
        growthStat: "Timeless value"
      }
    },
    {
      id: 3,
      name: "Machine Learning Basics",
      description: "Understand ML algorithms and implement basic models",
      estimatedTime: "10-12 hours",
      difficulty: "Intermediate",
      resources: ["Course: ML Fundamentals", "Project: Prediction Model"],
      industryRelevance: {
        points: [
          "ML knowledge required in 94% of data scientist positions",
          "ML engineers are among the highest-paid tech professionals"
        ],
        demandLevel: "Critical"
      },
      trendingInsights: {
        badge: "🤖 AI Era",
        insight: "Machine learning skills saw 234% increase in job demand",
        growthStat: "Explosive growth"
      }
    },
    {
      id: 4,
      name: "Data Visualization",
      description: "Create advanced visualizations to communicate insights effectively",
      estimatedTime: "5-6 hours",
      difficulty: "Intermediate",
      resources: ["Tool: Python Plotting", "Gallery: Visualization Examples"],
      industryRelevance: {
        points: [
          "Data visualization skills mentioned in 81% of DS job descriptions",
          "Visual communication increases data adoption by 73% in organizations"
        ],
        demandLevel: "Very High"
      },
      trendingInsights: {
        badge: "📊 Communication",
        insight: "Interactive visualization and storytelling skills highly valued",
        growthStat: "Communication focus"
      }
    },
    {
      id: 5,
      name: "Big Data Technologies",
      description: "Work with large datasets using distributed computing frameworks",
      estimatedTime: "8-10 hours",
      difficulty: "Advanced",
      resources: ["Platform: Cloud Computing", "Framework: Spark Basics"],
      industryRelevance: {
        points: [
          "Big data skills required in 67% of senior data science roles",
          "Big data specialists earn 38% more than traditional data scientists"
        ],
        demandLevel: "High"
      },
      trendingInsights: {
        badge: "☁️ Cloud",
        insight: "Cloud-based big data processing is the fastest-growing DS skill",
        growthStat: "Cloud transformation"
      }
    }
  ]
};

export const roleNames: { [key: string]: string } = {
  pm: "Product Manager",
  da: "Data Analyst",
  ux: "UX Designer",
  se: "Software Engineer",
  dm: "Digital Marketer",
  ds: "Data Scientist"
};