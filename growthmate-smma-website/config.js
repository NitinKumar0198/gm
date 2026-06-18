// =====================================================
// GROWTHMATE WEBSITE CONFIGURATION
// Edit this file to customize content easily
// =====================================================

const CONFIG = {
  // ==================== BRAND ====================
  brand: {
    name: "Growthmate",
    logo_icon: "⚡",
    tagline: "Real Estate Business Automation",
    description: "growthmate helps real estate entrepreneurs automate repetitive tasks, nurture leads, and close deals faster."
  },

  // ==================== HERO SECTION ====================
  hero: {
    title: "Automate Your Real Estate Business",
    subtitle_highlight: "& Scale Faster",
    description: "growthmate helps real estate entrepreneurs automate repetitive tasks, nurture leads, and close deals faster. Free up your time. Increase your revenue.",
    cta_button: "Schedule Free Consultation",
    stats: [
      {
        number: "3.5x",
        label: "Faster Closing"
      },
      {
        number: "80%",
        label: "Time Saved"
      }
    ]
  },

  // ==================== SERVICES ====================
  services: [
    {
      icon: "📧",
      title: "Lead Nurturing",
      description: "Automated email sequences that keep leads engaged and moving through your sales funnel without manual effort."
    },
    {
      icon: "📱",
      title: "SMS Marketing",
      description: "Targeted SMS campaigns to reach clients instantly with listings, offers, and appointment reminders."
    },
    {
      icon: "📊",
      title: "CRM Setup & Automation",
      description: "Custom CRM configuration that automates follow-ups, task management, and client communication."
    },
    {
      icon: "🎯",
      title: "Social Media Management",
      description: "Content scheduling, posting, and engagement strategies tailored for real estate professionals."
    },
    {
      icon: "📲",
      title: "Landing Pages",
      description: "High-converting landing pages optimized for lead capture and client acquisition."
    },
    {
      icon: "🔄",
      title: "Workflow Automation",
      description: "Custom automations that connect your tools and eliminate manual data entry and repetitive tasks."
    }
  ],

  // ==================== HOW IT WORKS ====================
  howItWorks: [
    {
      number: "01",
      title: "Discovery Call",
      description: "We understand your business goals, challenges, and current workflow to create a tailored automation strategy."
    },
    {
      number: "02",
      title: "Strategy & Setup",
      description: "Our experts design and implement custom automation workflows specifically for your real estate business."
    },
    {
      number: "03",
      title: "Optimization",
      description: "We monitor performance, optimize workflows, and ensure maximum ROI on every automation we implement."
    }
  ],

  // ==================== TESTIMONIALS ====================
  testimonials: [
    {
      name: "Sarah Mitchell",
      role: "Real Estate Agent",
      rating: 5,
      text: "Growthmate saved me 15 hours per week. My lead response time dropped from 24 hours to 5 minutes. I've closed 6 more deals in the last quarter."
    },
    {
      name: "James Rodriguez",
      role: "Real Estate Team Lead",
      rating: 5,
      text: "The CRM automation alone has transformed how our team operates. Our deal velocity increased by 40% and client satisfaction is at an all-time high."
    },
    {
      name: "Maria Garcia",
      role: "Real Estate Broker",
      rating: 5,
      text: "Invested in growthmate's services and got a 300% ROI in the first 6 months. Best decision for scaling my brokerage business."
    }
  ],

  // ==================== PRICING ====================
  pricing: [
    {
      name: "Starter",
      price: 2997,
      period: "/month",
      description: "Perfect for solo agents",
      featured: false,
      features: [
        "Email automation (500 contacts)",
        "Basic CRM setup",
        "Lead nurturing sequences",
        "Monthly optimization"
      ],
      cta: "Get Started"
    },
    {
      name: "Professional",
      price: 5997,
      period: "/month",
      description: "For growing teams",
      featured: true,
      badge: "POPULAR",
      features: [
        "Everything in Starter",
        "SMS automation (unlimited)",
        "CRM customization",
        "Social media management",
        "Custom workflows",
        "Bi-weekly optimization"
      ],
      cta: "Schedule Call"
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For brokerages & agencies",
      featured: false,
      features: [
        "Everything in Professional",
        "Advanced integrations",
        "Multi-team management",
        "Dedicated account manager",
        "Weekly consultations",
        "Custom development"
      ],
      cta: "Contact Us"
    }
  ],

  // ==================== FORM FIELDS ====================
  form: {
    businessTypes: [
      { value: "solo-agent", label: "Solo Agent" },
      { value: "team-lead", label: "Team Lead" },
      { value: "broker", label: "Broker" },
      { value: "agency", label: "Real Estate Agency" }
    ],
    automationLevels: [
      { value: "none", label: "No automation yet" },
      { value: "basic", label: "Basic automation" },
      { value: "moderate", label: "Some automation in place" },
      { value: "advanced", label: "Advanced setup" }
    ],
    timeSlots: [
      { value: "morning", label: "Morning (9 AM - 12 PM)" },
      { value: "afternoon", label: "Afternoon (12 PM - 5 PM)" },
      { value: "evening", label: "Evening (5 PM - 8 PM)" },
      { value: "flexible", label: "Flexible" }
    ]
  },

  // ==================== FOOTER ====================
  footer: {
    description: "Automating real estate businesses for faster growth.",
    contact: {
      email: "hello@growthmate.io",
      phone: "+1 (555) 123-4567"
    },
    links: {
      services: "#services",
      howItWorks: "#how-it-works",
      pricing: "#pricing"
    }
  },

  // ==================== COLORS ====================
  colors: {
    primary: "#6366f1",
    primaryLight: "#818cf8",
    primaryDark: "#4f46e5",
    secondary: "#ec4899",
    success: "#10b981",
    warning: "#f59e0b",
    danger: "#ef4444",
    bgPrimary: "#0f172a",
    bgSecondary: "#1e293b",
    textPrimary: "#f1f5f9",
    textSecondary: "#cbd5e1",
    textTertiary: "#94a3b8"
  }
};

// ==================== EXPORT ====================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
