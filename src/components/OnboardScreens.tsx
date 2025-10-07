import { useState, useEffect } from "react";
import { FormData } from "./OnboardingForm";

interface OnboardScreensProps {
  formData: FormData;
  onComplete: (data: Partial<FormData>) => void;
  onStepChange: (step: number) => void;
}

export const OnboardScreens = ({ formData, onComplete, onStepChange }: OnboardScreensProps) => {
  const [currentScreen, setCurrentScreen] = useState(1);
  const [screenData, setScreenData] = useState({
    // Section 1 - Startup Basics
    industry: formData.industry,
    foundingAge: formData.foundingAge,
    location: formData.location,
    teamSize: formData.teamSize,
    foundersBackground: formData.foundersBackground,

    // Section 2 - Product / Technology
    productType: formData.productType,
    aiUsage: formData.aiUsage,
    dataSources: formData.dataSources,
    techStack: formData.techStack,
    productMaturity: formData.productMaturity,

    // Section 3 - Market & Business
    marketSize: formData.marketSize,
    customerSegment: formData.customerSegment,
    revenueModel: formData.revenueModel,
    competitorsLandscape: formData.competitorsLandscape,
    tractionLevel: formData.tractionLevel,

    // Section 4 - Financial Data
    fundingRaised: formData.fundingRaised,
    burnRunway: formData.burnRunway,
    revenueBand: formData.revenueBand,

    // Section 5 - Team & Human Capital
    foundersSkills: formData.foundersSkills,
    teamRoles: formData.teamRoles,
    advisoryBoard: formData.advisoryBoard,

    // Section 6 - Operational / Execution
    milestones: formData.milestones,
    patentsIP: formData.patentsIP,
    partnerships: formData.partnerships,

    // Section 7 - Public Presence & Signals
    socialPress: formData.socialPress,
    websiteQuality: formData.websiteQuality,
    openSource: formData.openSource,

    // Section 8 - Qualitative Features
    pitchDeck: formData.pitchDeck,
    testimonials: formData.testimonials,
    founderInterviews: formData.founderInterviews,

    // Optional Macro
    industryTrend: formData.industryTrend,
    economicIndicator: formData.economicIndicator,
  });

  // Update step when component mounts or currentScreen changes
  useEffect(() => {
    onStepChange(currentScreen);
  }, [currentScreen, onStepChange]);

  const handleOptionSelect = (field: keyof typeof screenData, value: string) => {
    const newData = { ...screenData, [field]: value };
    setScreenData(newData);

    // Auto-advance to next screen
    setTimeout(() => {
      if (currentScreen < screens.length) {
        const nextScreen = currentScreen + 1;
        setCurrentScreen(nextScreen);
        onStepChange(nextScreen);
      } else {
        // Complete onboard section
        onComplete(newData);
      }
    }, 300);
  };

  const handleBackClick = () => {
    if (currentScreen > 1) {
      const prevScreen = currentScreen - 1;
      setCurrentScreen(prevScreen);
      onStepChange(prevScreen);
    }
  };

  const screens = [
    // Section 1 - Startup Basics
    {
      title: "Industry (Name & Domain)",
      field: "industry" as keyof typeof screenData,
      options: [
        { value: "tech", label: "Tech", icon: "💻" },
        { value: "healthcare", label: "Healthcare", icon: "🩺" },
        { value: "fintech", label: "Fintech", icon: "💳" },
        { value: "edtech", label: "Edtech", icon: "🎓" },
        { value: "other", label: "Other", icon: "🧭" },
      ]
    },
    {
      title: "Founding Year / Age",
      field: "foundingAge" as keyof typeof screenData,
      options: [
        { value: "pre-launch", label: "Pre-launch", icon: "🚧" },
        { value: "<1", label: "&lt;1 year", icon: "🍼" },
        { value: "1-3", label: "1-3 years", icon: "🌱" },
        { value: "3-5", label: "3-5 years", icon: "🌳" },
        { value: "5+", label: "5+ years", icon: "🏛️" },
      ]
    },
    {
      title: "Location / Ecosystem",
      field: "location" as keyof typeof screenData,
      options: [
        { value: "city", label: "City / Local ecosystem", icon: "🏙️" },
        { value: "country", label: "Country level", icon: "🏳️" },
        { value: "remote", label: "Remote / Distributed", icon: "🌐" },
        { value: "international", label: "International", icon: "✈️" },
      ]
    },
    {
      title: "Team Size & Composition",
      field: "teamSize" as keyof typeof screenData,
      options: [
        { value: "justme", label: "Just me", icon: "🚀" },
        { value: "2-5", label: "2-5", icon: "👥" },
        { value: "6-15", label: "6-15", icon: "👨‍👩‍👧‍👦" },
        { value: "15+", label: "15+", icon: "🏢" },
      ]
    },
    {
      title: "Founders' Background",
      field: "foundersBackground" as keyof typeof screenData,
      options: [
        { value: "academic", label: "Academic / Research", icon: "🎓" },
        { value: "previous-startup", label: "Previous startup", icon: "📈" },
        { value: "industry", label: "Industry experience", icon: "🏭" },
        { value: "business", label: "Business / Non-tech", icon: "💼" },
      ]
    },

    // Section 2 - Product / Technology
    {
      title: "Type of Product / Service",
      field: "productType" as keyof typeof screenData,
      options: [
        { value: "saas", label: "SaaS", icon: "☁️" },
        { value: "hardware", label: "Hardware", icon: "🔧" },
        { value: "marketplace", label: "Marketplace", icon: "🛒" },
        { value: "mobile", label: "Mobile app", icon: "📱" },
        { value: "other", label: "Other", icon: "✨" },
      ]
    },
    {
      title: "Use of AI / ML",
      field: "aiUsage" as keyof typeof screenData,
      options: [
        { value: "nlp", label: "NLP", icon: "🗣️" },
        { value: "cv", label: "Computer Vision", icon: "🖼️" },
        { value: "predictive", label: "Predictive Analytics", icon: "🔮" },
        { value: "recommend", label: "Recommendation", icon: "⭐" },
        { value: "none", label: "None / Other", icon: "➕" },
      ]
    },
    {
      title: "Primary Data Sources",
      field: "dataSources" as keyof typeof screenData,
      options: [
        { value: "proprietary", label: "Proprietary", icon: "🔒" },
        { value: "public", label: "Public", icon: "🌍" },
        { value: "crowdsourced", label: "Crowdsourced", icon: "🤝" },
        { value: "third-party", label: "Third-party", icon: "🔗" },
      ]
    },
    {
      title: "Technology Stack (primary)",
      field: "techStack" as keyof typeof screenData,
      options: [
        { value: "python_tensorflow", label: "Python / TensorFlow", icon: "🐍" },
        { value: "node_react", label: "Node / React", icon: "⚛️" },
        { value: "serverless_cloud", label: "Serverless / Cloud", icon: "☁️" },
        { value: "other", label: "Other", icon: "🧩" },
      ]
    },
    {
      title: "Maturity of Product",
      field: "productMaturity" as keyof typeof screenData,
      options: [
        { value: "idea", label: "Idea stage", icon: "💡" },
        { value: "prototype", label: "Prototype", icon: "🧪" },
        { value: "mvp", label: "MVP", icon: "🚀" },
        { value: "beta", label: "Beta", icon: "🧭" },
        { value: "launched", label: "Launched", icon: "🏁" },
      ]
    },

    // Section 3 - Market & Business
    {
      title: "Target Market Size",
      field: "marketSize" as keyof typeof screenData,
      options: [
        { value: "niche", label: "Niche", icon: "🔎" },
        { value: "regional", label: "Regional", icon: "📍" },
        { value: "national", label: "National", icon: "🗺️" },
        { value: "global", label: "Global", icon: "🌐" },
      ]
    },
    {
      title: "Customer Segment",
      field: "customerSegment" as keyof typeof screenData,
      options: [
        { value: "b2b", label: "B2B", icon: "🏢" },
        { value: "b2c", label: "B2C", icon: "🧑‍🤝‍🧑" },
        { value: "b2g", label: "B2G", icon: "🏛️" },
        { value: "hybrid", label: "Hybrid", icon: "�" },
      ]
    },
    {
      title: "Revenue Model",
      field: "revenueModel" as keyof typeof screenData,
      options: [
        { value: "subscription", label: "Subscription", icon: "🔁" },
        { value: "commission", label: "Commission", icon: "�" },
        { value: "ads", label: "Ads", icon: "�" },
        { value: "licensing", label: "Licensing", icon: "�" },
        { value: "one-time", label: "One-time sale", icon: "🧾" },
      ]
    },
    {
      title: "Competitors / Competitive Advantage",
      field: "competitorsLandscape" as keyof typeof screenData,
      options: [
        { value: "many", label: "Many competitors", icon: "📊" },
        { value: "few", label: "Few competitors", icon: "🌟" },
        { value: "unique-ip", label: "Unique tech / IP", icon: "🧠" },
        { value: "network", label: "Strong network", icon: "🔗" },
      ]
    },
    {
      title: "Traction Metrics",
      field: "tractionLevel" as keyof typeof screenData,
      options: [
        { value: "none", label: "No traction", icon: "⚪" },
        { value: "early-users", label: "Early users", icon: "�" },
        { value: "growing", label: "Growing users", icon: "📈" },
        { value: "revenue", label: "Revenue generating", icon: "💵" },
      ]
    },

    // Section 4 - Financial Data
    {
      title: "Funding Raised",
      field: "fundingRaised" as keyof typeof screenData,
      options: [
        { value: "none", label: "None", icon: "🚫" },
        { value: "pre-seed", label: "Pre-seed / Angel", icon: "🌱" },
        { value: "seed", label: "Seed", icon: "🌿" },
        { value: "series-a", label: "Series A+", icon: "🌲" },
      ]
    },
    {
      title: "Burn Rate / Runway",
      field: "burnRunway" as keyof typeof screenData,
      options: [
        { value: "<3", label: "<3 months", icon: "⏳" },
        { value: "3-6", label: "3-6 months", icon: "�" },
        { value: "6-12", label: "6-12 months", icon: "🗓️" },
        { value: "12+", label: "12+ months", icon: "🔒" },
      ]
    },
    {
      title: "Revenue / ARR / MRR",
      field: "revenueBand" as keyof typeof screenData,
      options: [
        { value: "none", label: "No revenue", icon: "⚪" },
        { value: "<10k", label: "<$10k MRR", icon: "💧" },
        { value: "10k-100k", label: "$10k-$100k MRR", icon: "💧💧" },
        { value: ">100k", label: ">$100k MRR", icon: "💰" },
      ]
    },

    // Section 5 - Team & Human Capital
    {
      title: "Founders' Skills",
      field: "foundersSkills" as keyof typeof screenData,
      options: [
        { value: "ml", label: "ML / AI expertise", icon: "🤖" },
        { value: "technical", label: "Technical", icon: "🛠️" },
        { value: "business", label: "Business", icon: "📊" },
        { value: "hybrid", label: "Hybrid", icon: "🔀" },
      ]
    },
    {
      title: "Team Roles Present",
      field: "teamRoles" as keyof typeof screenData,
      options: [
        { value: "engineers", label: "Engineers", icon: "👨‍💻" },
        { value: "marketers", label: "Marketers", icon: "📣" },
        { value: "sales", label: "Sales", icon: "🤝" },
        { value: "advisors", label: "Advisors", icon: "🧭" },
      ]
    },
    {
      title: "Advisory Board",
      field: "advisoryBoard" as keyof typeof screenData,
      options: [
        { value: "none", label: "None", icon: "🚫" },
        { value: "industry", label: "Industry advisors", icon: "🏭" },
        { value: "academic", label: "Academic advisors", icon: "�" },
        { value: "investors", label: "Investor advisors", icon: "💼" },
      ]
    },

    // Section 6 - Operational / Execution
    {
      title: "Milestones Achieved",
      field: "milestones" as keyof typeof screenData,
      options: [
        { value: "prototype", label: "Prototype", icon: "🧪" },
        { value: "pilot", label: "Pilot", icon: "🧭" },
        { value: "first-customers", label: "First customers", icon: "🤝" },
        { value: "revenue", label: "Revenue", icon: "💵" },
      ]
    },
    {
      title: "Patents or IP",
      field: "patentsIP" as keyof typeof screenData,
      options: [
        { value: "yes", label: "Yes", icon: "🔐" },
        { value: "no", label: "No", icon: "❌" },
        { value: "filing", label: "Filing / Pending", icon: "📄" },
      ]
    },
    {
      title: "Partnerships & Collaborations",
      field: "partnerships" as keyof typeof screenData,
      options: [
        { value: "universities", label: "Universities", icon: "🏫" },
        { value: "corporates", label: "Corporates", icon: "🏢" },
        { value: "accelerators", label: "Accelerators", icon: "🚀" },
        { value: "none", label: "None", icon: "⬜" },
      ]
    },

    // Section 7 - Public Presence & Signals
    {
      title: "Social Media / Press Mentions",
      field: "socialPress" as keyof typeof screenData,
      options: [
        { value: "active", label: "Active / Lots of mentions", icon: "📣" },
        { value: "some", label: "Some mentions", icon: "📰" },
        { value: "none", label: "None", icon: "⚪" },
      ]
    },
    {
      title: "Website / Product Quality",
      field: "websiteQuality" as keyof typeof screenData,
      options: [
        { value: "prototype", label: "Prototype / Coming soon", icon: "🧩" },
        { value: "basic", label: "Basic site", icon: "📝" },
        { value: "professional", label: "Professional", icon: "✨" },
        { value: "na", label: "N/A", icon: "⭕" },
      ]
    },
    {
      title: "Community / Open Source Contributions",
      field: "openSource" as keyof typeof screenData,
      options: [
        { value: "active", label: "Active on GitHub / OSS", icon: "🐙" },
        { value: "some", label: "Some contributions", icon: "🔧" },
        { value: "none", label: "None", icon: "⚪" },
      ]
    },

    // Section 8 - Qualitative Features
    {
      title: "Pitch Deck / Mission Statement",
      field: "pitchDeck" as keyof typeof screenData,
      options: [
        { value: "available", label: "Available", icon: "📁" },
        { value: "in-progress", label: "In progress", icon: "🛠️" },
        { value: "none", label: "None", icon: "🚫" },
      ]
    },
    {
      title: "Reviews / Testimonials",
      field: "testimonials" as keyof typeof screenData,
      options: [
        { value: "yes", label: "Yes", icon: "⭐" },
        { value: "no", label: "No", icon: "⚪" },
      ]
    },
    {
      title: "Founder Interviews / Quotes",
      field: "founderInterviews" as keyof typeof screenData,
      options: [
        { value: "recorded", label: "Recorded", icon: "🎥" },
        { value: "written", label: "Written", icon: "✍️" },
        { value: "none", label: "None", icon: "⭕" },
      ]
    },

    // Optional Macro Features
    {
      title: "Industry Trends",
      field: "industryTrend" as keyof typeof screenData,
      options: [
        { value: "growing", label: "Growing", icon: "📈" },
        { value: "stable", label: "Stable", icon: "⚖️" },
        { value: "declining", label: "Declining", icon: "📉" },
        { value: "unknown", label: "Unknown", icon: "❓" },
      ]
    },
    {
      title: "Economic Indicators",
      field: "economicIndicator" as keyof typeof screenData,
      options: [
        { value: "favorable", label: "Favorable", icon: "✅" },
        { value: "neutral", label: "Neutral", icon: "➖" },
        { value: "challenging", label: "Challenging", icon: "⚠️" },
      ]
    },
  ];

  const currentScreenData = screens[currentScreen - 1];

  return (
    <div className="cosmic-card p-8 animate-fade-in">
      <div className="text-center mb-8">
        <div className="flex justify-center items-center gap-2 mb-6">
          {screens.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-500 ${
                index + 1 <= currentScreen 
                  ? 'w-8 bg-cosmic shadow-cosmic' 
                  : 'w-2 bg-muted'
              }`}
            />
          ))}
        </div>

        <h1 className="text-3xl font-bold mb-2 bg-cosmic bg-clip-text text-transparent">
          {currentScreenData.title}
        </h1>
        <p className="text-muted-foreground">
          Screen {currentScreen} of {screens.length}
        </p>
      </div>

      <div className="space-y-4">
        {currentScreenData.options.map((option) => (
          <button
            key={option.value}
            onClick={() => handleOptionSelect(currentScreenData.field, option.value)}
            className={`w-full p-6 rounded-xl border transition-all duration-300 text-left group hover:scale-105 ${
              screenData[currentScreenData.field] === option.value
                ? 'border-primary bg-primary/10 shadow-cosmic'
                : 'border-border/30 hover:border-primary/50 hover:bg-card'
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">{option.icon}</span>
              <span className="text-lg font-medium group-hover:text-primary transition-colors">
                {option.label}
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-between items-center mt-8">
        <button
          onClick={handleBackClick}
          disabled={currentScreen === 1}
          className={`px-6 py-2 rounded-lg border transition-all duration-300 ${
            currentScreen === 1
              ? 'opacity-50 cursor-not-allowed border-border/30 text-muted-foreground'
              : 'border-border/50 hover:border-primary/50 hover:text-primary'
          }`}
        >
          ← Back
        </button>

        <p className="text-sm text-muted-foreground">
          Click any option to continue to the next step
        </p>
      </div>
    </div>
  );
};