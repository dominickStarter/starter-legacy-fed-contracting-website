export type NavItem = {
  label: string;
  href: string;
};

export type CardContent = {
  title: string;
  description: string;
  icon: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type ServiceTier = {
  name: string;
  description: string;
  features: string[];
  emphasized?: boolean;
};

export const company = {
  name: "Starter Legacy",
  legalPartner: "[Legal Partner Name]",
  email: "[Email]",
  phone: "[Phone]",
  location: "[Location]"
};

export const disclaimer =
  "This company provides business readiness, education, coordination, and setup support for government contracting preparation. We do not guarantee contract awards, provide legal advice directly, or submit bids on behalf of clients. Legal services are provided by an affiliated or partnered legal firm where applicable.";

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "Legal Support", href: "/legal-support" },
  { label: "Resources", href: "/resources" },
  { label: "Get Started", href: "/get-started" },
  { label: "Contact", href: "/contact" }
];

export const audienceCards: CardContent[] = [
  {
    title: "Veterans starting a business",
    description: "Clear readiness steps for service members moving from an idea into an organized business structure.",
    icon: "shield"
  },
  {
    title: "Existing small businesses",
    description: "Support for owners who need to organize registrations, documents, and next-step readiness items.",
    icon: "building"
  },
  {
    title: "Civilian entrepreneurs",
    description: "Plain-language guidance for founders who want to understand the federal contracting setup path.",
    icon: "briefcase"
  },
  {
    title: "Veteran-owned businesses",
    description: "Readiness planning for businesses preparing to evaluate SBA and VA resource pathways.",
    icon: "star"
  },
  {
    title: "New businesses preparing for eligibility",
    description: "A structured starting point for owners who need entity, tax, registration, and profile basics aligned.",
    icon: "check"
  }
];

export const processSteps: ProcessStep[] = [
  {
    title: "Business and founder alignment",
    description: "Clarify owner goals, business stage, services offered, and practical readiness gaps."
  },
  {
    title: "Entity and legal coordination",
    description: "Identify legal setup needs and coordinate with the partnered legal firm when legal services are required."
  },
  {
    title: "Business readiness assessment",
    description: "Review core company information, tax identifiers, experience, certifications, and document status."
  },
  {
    title: "Government registration preparation",
    description: "Educate clients on SAM.gov, UEI, profile inputs, and information needed before registration work begins."
  },
  {
    title: "Capability statement and code support",
    description: "Prepare the basic business narrative, differentiators, past performance details, and relevant industry codes."
  },
  {
    title: "Resource connection and roadmap",
    description: "Direct clients toward SBA, VA, and agency resources with a written next-step contracting-readiness roadmap."
  }
];

export const services: CardContent[] = [
  {
    title: "Business readiness assessment",
    description: "Review the business stage, entity status, registrations, capabilities, experience, and gaps that should be resolved before pursuing opportunities.",
    icon: "clipboard"
  },
  {
    title: "Startup and entity formation coordination",
    description: "Help founders understand what setup information is needed, then coordinate legal formation work through the partnered legal firm.",
    icon: "file"
  },
  {
    title: "Legal partner coordination",
    description: "Route legal duties, legal advice, agreements, formation documents, and compliance language to the partnered legal firm.",
    icon: "scale"
  },
  {
    title: "SAM.gov readiness guidance",
    description: "Explain the information, records, and business details typically needed to prepare for SAM.gov registration.",
    icon: "landmark"
  },
  {
    title: "UEI preparation education",
    description: "Help clients understand the Unique Entity ID concept and what information should be organized for registration readiness.",
    icon: "key"
  },
  {
    title: "NAICS and industry code support",
    description: "Research likely industry code categories based on the business's products, services, and market focus.",
    icon: "search"
  },
  {
    title: "Capability statement preparation",
    description: "Develop a concise capability statement framework with services, differentiators, company data, and relevant experience.",
    icon: "id"
  },
  {
    title: "Veteran-owned business readiness",
    description: "Help veteran-owned businesses organize information before reviewing SBA, VA, and certification resource pathways.",
    icon: "medal"
  },
  {
    title: "SBA/VA resource guidance",
    description: "Point clients toward public small-business, veteran-business, and training resources that support informed next steps.",
    icon: "map"
  },
  {
    title: "Compliance education",
    description: "Provide practical one-pagers and basic education on readiness topics while legal language is handled by the legal partner.",
    icon: "book"
  },
  {
    title: "Contracting-readiness roadmap",
    description: "Create a prioritized plan showing what is complete, what is missing, and what the client should address next.",
    icon: "route"
  }
];

export const serviceTiers: ServiceTier[] = [
  {
    name: "Basic Plan",
    description: "A starting point for owners who need clarity before they take registration or setup steps.",
    features: ["Readiness assessment", "Startup checklist", "Basic guidance", "SBA/VA and public resource direction"]
  },
  {
    name: "Pro Plan",
    description: "A coordinated pathway for businesses that need readiness support plus legal setup coordination.",
    emphasized: true,
    features: [
      "Everything in Basic",
      "Legal coordination support through the partnered legal firm",
      "Registration preparation education",
      "Readiness gap review"
    ]
  },
  {
    name: "Premium Plan",
    description: "A deeper readiness package for clients who need structured planning and practical preparation materials.",
    features: [
      "Everything in Pro",
      "Capability statement support",
      "Code research support",
      "Structured contracting-readiness roadmap"
    ]
  }
];

export const resourceItems: CardContent[] = [
  {
    title: "SAM.gov readiness",
    description: "Understand the types of business records and points of contact often needed before registration activity.",
    icon: "landmark"
  },
  {
    title: "SBA learning pathways",
    description: "Use public small-business resources to study certification concepts, business development programs, and training options.",
    icon: "graduation"
  },
  {
    title: "VA resource direction",
    description: "Review veteran-business resources and identify what company information should be organized before exploring programs.",
    icon: "heart"
  },
  {
    title: "Capability statement basics",
    description: "Prepare a practical one-page profile that explains services, company data, differentiators, and relevant experience.",
    icon: "id"
  }
];

export const pageMeta = {
  home: {
    title: "Starter Legacy | Government Contracting Readiness",
    description:
      "Business readiness, registration preparation, legal coordination, and planning support for government contracting preparation."
  },
  about: {
    title: "About | Starter Legacy",
    description: "Learn how Starter Legacy helps veterans, civilians, entrepreneurs, and small businesses prepare for contracting readiness."
  },
  services: {
    title: "Services | Starter Legacy",
    description: "Readiness assessment, SAM.gov preparation guidance, NAICS support, capability statement preparation, and legal coordination."
  },
  process: {
    title: "Process | Starter Legacy",
    description: "A clear readiness process from intake through business review, legal coordination, materials preparation, and roadmap delivery."
  },
  legal: {
    title: "Legal Support | Starter Legacy",
    description: "How Starter Legacy coordinates legal needs with [Legal Partner Name] while focusing on business readiness support."
  },
  resources: {
    title: "Resources | Starter Legacy",
    description: "Practical government contracting readiness resources for business owners preparing their next steps."
  },
  intake: {
    title: "Get Started | Starter Legacy",
    description: "Submit a readiness assessment intake form for government contracting preparation support."
  },
  contact: {
    title: "Contact | Starter Legacy",
    description: "Contact Starter Legacy to discuss government contracting readiness, setup support, and consultation options."
  }
};
