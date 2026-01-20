export interface Bot {
  department_id: string;
  bot_id: string;
  bot_name: string;
  bot_description: string;
  bot_slug: string;
  category: string;
}

export interface Category {
  name: string;
  slug: string;
  icon: string;
  description: string;
  benefits: string[];
}

export const TILEDESK_CONFIG = {
  projectId: '696b061729d6bf001362cd89',
  baseUrl: 'https://app.botsare.live',
  widgetUrl: 'https://app.botsare.live/widget/launch.js'
};

export const categories: Record<string, Category> = {
  "Customer Support": {
    name: "Customer Support",
    slug: "customer-support",
    icon: "Headphones",
    description: "AI-powered support agents that handle inquiries, route tickets, and provide instant resolutions 24/7.",
    benefits: ["Reduce response time by 90%", "Handle unlimited concurrent chats", "Intelligent ticket routing", "Seamless human handoff"]
  },
  "E-commerce & Retail": {
    name: "E-commerce & Retail",
    slug: "ecommerce-retail",
    icon: "ShoppingCart",
    description: "Shopping assistants that boost conversions, recover carts, and handle order inquiries seamlessly.",
    benefits: ["Recover abandoned carts", "Personalized recommendations", "Real-time order tracking", "Automated returns processing"]
  },
  "Banking & Finance": {
    name: "Banking & Finance",
    slug: "banking-finance",
    icon: "Landmark",
    description: "Secure financial assistants for account services, fraud reporting, and loan pre-qualification.",
    benefits: ["Secure transaction inquiries", "Instant fraud reporting", "Loan pre-qualification", "24/7 account support"]
  },
  "Healthcare": {
    name: "Healthcare",
    slug: "healthcare",
    icon: "Heart",
    description: "HIPAA-aware assistants for appointment scheduling, insurance questions, and symptom triage.",
    benefits: ["Easy appointment booking", "Insurance verification", "Symptom assessment", "Care navigation"]
  },
  "Travel & Hospitality": {
    name: "Travel & Hospitality",
    slug: "travel-hospitality",
    icon: "Plane",
    description: "Travel companions that handle bookings, changes, and guest services around the clock.",
    benefits: ["Instant booking assistance", "Real-time flight updates", "Concierge services", "Loyalty program support"]
  },
  "Real Estate": {
    name: "Real Estate",
    slug: "real-estate",
    icon: "Home",
    description: "Property assistants that qualify leads, schedule tours, and handle listing inquiries.",
    benefits: ["Lead qualification", "Tour scheduling", "Property matching", "Market insights"]
  },
  "Logistics & Delivery": {
    name: "Logistics & Delivery",
    slug: "logistics-delivery",
    icon: "Package",
    description: "Shipping assistants for tracking, delivery updates, and damage claims.",
    benefits: ["Real-time tracking", "Delivery rescheduling", "Damage claim processing", "Proactive notifications"]
  },
  "Education": {
    name: "Education",
    slug: "education",
    icon: "GraduationCap",
    description: "Academic assistants for admissions, enrollment, and student support.",
    benefits: ["Admissions guidance", "Course registration", "Financial aid help", "Student support routing"]
  },
  "Telecom": {
    name: "Telecom",
    slug: "telecom",
    icon: "Smartphone",
    description: "Telecom assistants for billing, network issues, and SIM activation.",
    benefits: ["Billing inquiries", "Plan changes", "Network troubleshooting", "SIM activation"]
  },
  "Sales": {
    name: "Sales",
    slug: "sales",
    icon: "Briefcase",
    description: "Sales assistants that qualify leads, handle objections, and route opportunities.",
    benefits: ["Lead qualification", "Objection handling", "Meeting scheduling", "CRM integration"]
  },
  "HR & Recruiting": {
    name: "HR & Recruiting",
    slug: "hr-recruiting",
    icon: "Users",
    description: "HR assistants for candidate screening, onboarding, and employee support.",
    benefits: ["Resume screening", "Interview scheduling", "Onboarding automation", "Policy Q&A"]
  },
  "Security & Compliance": {
    name: "Security & Compliance",
    slug: "security-compliance",
    icon: "Shield",
    description: "Security assistants for incident response, compliance checklists, and evidence gathering.",
    benefits: ["Incident reporting", "Compliance tracking", "Evidence collection", "Audit preparation"]
  },
  "Marketing": {
    name: "Marketing",
    slug: "marketing",
    icon: "Megaphone",
    description: "Marketing assistants for campaign briefs, content ideas, and press releases.",
    benefits: ["Campaign planning", "Content generation", "Brand consistency", "Performance tracking"]
  },
  "Content Generation": {
    name: "Content Generation",
    slug: "content-generation",
    icon: "PenTool",
    description: "AI writers that draft, revise, and polish business documents.",
    benefits: ["Document drafting", "Iterative revision", "Consistent formatting", "Multi-format output"]
  },
  "Technical & Dev Tools": {
    name: "Technical & Dev Tools",
    slug: "technical-dev-tools",
    icon: "Settings",
    description: "Developer assistants for API integration, webhooks, and debugging.",
    benefits: ["API troubleshooting", "Webhook debugging", "Integration support", "Documentation help"]
  },
  "Troubleshooting": {
    name: "Troubleshooting",
    slug: "troubleshooting",
    icon: "Wrench",
    description: "Diagnostic assistants that guide users through common technical issues.",
    benefits: ["Step-by-step guidance", "Common issue resolution", "Escalation routing", "Knowledge capture"]
  },
  "Customer Success": {
    name: "Customer Success",
    slug: "customer-success",
    icon: "Star",
    description: "Success assistants for surveys, churn prevention, and account management.",
    benefits: ["NPS collection", "Churn prediction", "Proactive outreach", "Account health monitoring"]
  },
  "General": {
    name: "General",
    slug: "general",
    icon: "Bot",
    description: "Versatile assistants for common business workflows and automation.",
    benefits: ["Workflow automation", "Multi-channel support", "Custom integrations", "Flexible deployment"]
  }
};

export const bots: Bot[] = [
  { department_id: "696f0c5a4ac81400125ddb11", bot_id: "696b2cf74ac81400125cd6b1", bot_name: "Tier-1 Support Deflection", bot_description: "Support KB deflection demo - answers common questions, escalates on NOANS", bot_slug: "tier-1-support-deflection", category: "Customer Support" },
  { department_id: "696f0c5a4ac81400125ddb15", bot_id: "696b2cf94ac81400125cd6bc", bot_name: "Multi-KB Support Agent", bot_description: "Multi-namespace KB demo - Product A vs Product B segmented knowledge", bot_slug: "multi-kb-support-agent", category: "Customer Support" },
  { department_id: "696f0c5b4ac81400125ddb18", bot_id: "696b2cfb4ac81400125cd6c7", bot_name: "Support Triage Agent", bot_description: "AI triage demo - GPT classification, tag application, department routing", bot_slug: "support-triage-agent", category: "Customer Support" },
  { department_id: "696f0c5b4ac81400125ddb1b", bot_id: "696b2cfc4ac81400125cd6d2", bot_name: "HITL Escalation", bot_description: "Human-in-the-loop demo - agent availability check, handoff, offline capture", bot_slug: "hitl-escalation", category: "General" },
  { department_id: "696f0c5c4ac81400125ddb1e", bot_id: "696b2cfe4ac81400125cd6dd", bot_name: "Post-Resolution Survey", bot_description: "Survey bot demo - CSAT rating, feedback capture, agent reassignment", bot_slug: "post-resolution-survey", category: "Customer Success" },
  { department_id: "696f0c5c4ac81400125ddb21", bot_id: "696b2d004ac81400125cd6e8", bot_name: "API Integration", bot_description: "API integration demo - order lookup, JSON parsing, error handling", bot_slug: "api-integration", category: "Technical & Dev Tools" },
  { department_id: "696f0c5d4ac81400125ddb24", bot_id: "696b2d024ac81400125cd6f3", bot_name: "Workflow Automation", bot_description: "Make.com/n8n demo - workflow trigger, success/fail paths", bot_slug: "workflow-automation", category: "General" },
  { department_id: "696f0c5d4ac81400125ddb27", bot_id: "696b2d044ac81400125cd6fe", bot_name: "Email Automation", bot_description: "Transactional email demo - email capture, template send, validation", bot_slug: "email-automation", category: "General" },
  { department_id: "696f0c5e4ac81400125ddb2a", bot_id: "696b2d064ac81400125cd709", bot_name: "Webhook Inbound", bot_description: "Webhook bot demo - payload validation, Web Response, downstream actions", bot_slug: "webhook-inbound", category: "Technical & Dev Tools" },
  { department_id: "696f0c5f4ac81400125ddb2d", bot_id: "696b2d074ac81400125cd714", bot_name: "Web Widget Setup", bot_description: "Web widget demo - welcome flow, Q&A, DefaultFallback", bot_slug: "web-widget-setup", category: "General" },
  { department_id: "696f0c5f4ac81400125ddb30", bot_id: "696b2d094ac81400125cd737", bot_name: "WhatsApp Setup", bot_description: "WhatsApp channel demo - template messaging patterns", bot_slug: "whatsapp-setup", category: "General" },
  { department_id: "696f0c604ac81400125ddb33", bot_id: "696b2d0b4ac81400125cd742", bot_name: "Messenger Setup", bot_description: "Facebook Messenger demo - channel-agnostic conversation flow", bot_slug: "messenger-setup", category: "General" },
  { department_id: "696f0c604ac81400125ddb36", bot_id: "696b2d0d4ac81400125cd74d", bot_name: "Telegram Setup", bot_description: "Telegram channel demo - works without Telegram enabled", bot_slug: "telegram-setup", category: "General" },
  { department_id: "696f0c614ac81400125ddb39", bot_id: "696b2d0f4ac81400125cd758", bot_name: "Voice IVR", bot_description: "Voice/IVR demo - DTMF menu simulation, transfer logic", bot_slug: "voice-ivr", category: "General" },
  { department_id: "696f0c614ac81400125ddb3c", bot_id: "696b2d114ac81400125cd763", bot_name: "Router Bot", bot_description: "Router orchestrator - Replace Bot navigation to specialist bots", bot_slug: "router-bot", category: "General" },
  { department_id: "696f0c624ac81400125ddb3f", bot_id: "696b2d124ac81400125cd76e", bot_name: "Sales Specialist", bot_description: "Sales specialist bot - handles sales inquiries after router transfer", bot_slug: "sales-specialist", category: "Sales" },
  { department_id: "696f0c624ac81400125ddb42", bot_id: "696b2d144ac81400125cd779", bot_name: "Support Specialist", bot_description: "Support specialist bot - handles support inquiries after router transfer", bot_slug: "support-specialist", category: "Customer Support" },
  { department_id: "696f0c634ac81400125ddb45", bot_id: "696b2d164ac81400125cd784", bot_name: "Multi-LLM Prompt", bot_description: "Multi-LLM strategy demo - provider selection, PromptAI action", bot_slug: "multi-llm-prompt", category: "General" },
  { department_id: "696f0c634ac81400125ddb48", bot_id: "696b2d184ac81400125cd78f", bot_name: "Tagging Analytics", bot_description: "Observability demo - tag taxonomy, Add Tag actions, analytics notes", bot_slug: "tagging-analytics", category: "General" },
  { department_id: "696f0c644ac81400125ddb4b", bot_id: "696b2d1a4ac81400125cd79a", bot_name: "Guardrails", bot_description: "Conversation safety demo - bounded outputs, NOANS handling, no prompt leakage", bot_slug: "guardrails", category: "General" },
  { department_id: "696f0c644ac81400125ddb4e", bot_id: "696b2d1b4ac81400125cd7a5", bot_name: "WhatsApp Templates", bot_description: "WhatsApp proactive messaging demo - template send simulation", bot_slug: "whatsapp-templates", category: "General" },
  { department_id: "696f0c654ac81400125ddb51", bot_id: "696b67b24ac81400125cfc28", bot_name: "Website Sales Assistant", bot_description: "Lead capture and routing demo - captures name/email, validates, routes to Sales dept", bot_slug: "website-sales-assistant", category: "Sales" },
  { department_id: "696f0c664ac81400125ddb54", bot_id: "696c4bea4ac81400125d32b9", bot_name: "Demo Chatbot", bot_description: "General purpose demo chatbot for testing and exploration", bot_slug: "demo-chatbot", category: "General" },
  { department_id: "696f0c664ac81400125ddb57", bot_id: "696c80524ac81400125d4c25", bot_name: "E-commerce Cart Recovery Assistant", bot_description: "Recover abandoned carts with personalized outreach and incentives", bot_slug: "e-commerce-cart-recovery-assistant", category: "E-commerce & Retail" },
  { department_id: "696f0c674ac81400125ddb5a", bot_id: "696ded2c4ac81400125d89fe", bot_name: "E-commerce & Retail - Order Status & Tracking", bot_description: "Help customers track their orders in real-time with delivery updates", bot_slug: "ecommerce-order-status-tracking", category: "E-commerce & Retail" },
  { department_id: "696f0c674ac81400125ddb5d", bot_id: "696ded2e4ac81400125d8a3c", bot_name: "E-commerce & Retail - Returns & Refund Intake (RMA)", bot_description: "Streamline return and refund requests with automated RMA processing", bot_slug: "ecommerce-returns-refund-intake", category: "E-commerce & Retail" },
  { department_id: "696f0c684ac81400125ddb60", bot_id: "696ded314ac81400125d8a6f", bot_name: "E-commerce & Retail - Product Finder (Gift/Recommendation)", bot_description: "AI-powered product recommendations and gift finder assistant", bot_slug: "ecommerce-product-finder", category: "E-commerce & Retail" },
  { department_id: "696f0c684ac81400125ddb63", bot_id: "696ded344ac81400125d8a9e", bot_name: "Banking & Financial Services - Balance/Transactions Help (Secure)", bot_description: "Secure account balance and transaction inquiries with authentication", bot_slug: "banking-balance-transactions", category: "Banking & Finance" },
  { department_id: "696f0c694ac81400125ddb66", bot_id: "696ded374ac81400125d8acd", bot_name: "Banking & Financial Services - Lost/Stolen Card or Fraud Report", bot_description: "Immediate response for card issues and fraud with instant card blocking", bot_slug: "banking-lost-stolen-card", category: "Banking & Finance" },
  { department_id: "696f0c694ac81400125ddb69", bot_id: "696ded3a4ac81400125d8b00", bot_name: "Banking & Financial Services - Loan/Credit Pre-Qualification Intake", bot_description: "Pre-qualify customers for loans and credit products instantly", bot_slug: "banking-loan-prequalification", category: "Banking & Finance" },
  { department_id: "696f0c6a4ac81400125ddb6c", bot_id: "696ded3d4ac81400125d8b33", bot_name: "Healthcare - Appointment Scheduling Request", bot_description: "Easy appointment booking for patients with provider matching", bot_slug: "healthcare-appointment-scheduling", category: "Healthcare" },
  { department_id: "696f0c6a4ac81400125ddb6f", bot_id: "696ded404ac81400125d8b66", bot_name: "Healthcare - Insurance/Coverage Question Intake", bot_description: "Answer insurance and coverage questions with plan details", bot_slug: "healthcare-insurance-coverage", category: "Healthcare" },
  { department_id: "696f0c6b4ac81400125ddb72", bot_id: "696ded424ac81400125d8b99", bot_name: "Healthcare - Symptom Triage (Non-diagnostic)", bot_description: "Guide patients to appropriate care pathways based on symptoms", bot_slug: "healthcare-symptom-triage", category: "Healthcare" },
  { department_id: "696f0c6b4ac81400125ddb75", bot_id: "696ded454ac81400125d8bcc", bot_name: "Travel - Trip Planning & Booking Inquiry", bot_description: "Help travelers plan and book their trips with recommendations", bot_slug: "travel-trip-planning", category: "Travel & Hospitality" },
  { department_id: "696f0c6c4ac81400125ddb78", bot_id: "696ded484ac81400125d8bff", bot_name: "Travel - Change/Cancel Booking Request", bot_description: "Handle booking changes and cancellations with policy guidance", bot_slug: "travel-change-cancel-booking", category: "Travel & Hospitality" },
  { department_id: "696f0c6c4ac81400125ddb7b", bot_id: "696ded4b4ac81400125d8c32", bot_name: "Travel - Flight Status/Delay Help", bot_description: "Real-time flight status and delay assistance with rebooking options", bot_slug: "travel-flight-status", category: "Travel & Hospitality" },
  { department_id: "696f0c6d4ac81400125ddb7e", bot_id: "696ded4e4ac81400125d8c65", bot_name: "Real Estate - Buyer Lead Qualification + Property Search", bot_description: "Qualify buyers and match them with properties based on preferences", bot_slug: "real-estate-buyer-qualification", category: "Real Estate" },
  { department_id: "696f0c6e4ac81400125ddb81", bot_id: "696ded514ac81400125d8c98", bot_name: "Real Estate - Schedule a Property Tour", bot_description: "Book property viewings and tours with agent coordination", bot_slug: "real-estate-schedule-tour", category: "Real Estate" },
  { department_id: "696f0c6e4ac81400125ddb84", bot_id: "696ded544ac81400125d8ccb", bot_name: "Real Estate - Seller Valuation / Listing Intake", bot_description: "Capture seller information for property valuations and listings", bot_slug: "real-estate-seller-valuation", category: "Real Estate" },
  { department_id: "696f0c6f4ac81400125ddb87", bot_id: "696ded574ac81400125d8cfe", bot_name: "Logistics & Delivery - Shipment Tracking Request", bot_description: "Track packages and shipments in real-time across carriers", bot_slug: "logistics-shipment-tracking", category: "Logistics & Delivery" },
  { department_id: "696f0c6f4ac81400125ddb8a", bot_id: "696ded5a4ac81400125d8d2d", bot_name: "Logistics & Delivery - Reschedule Delivery / Address Update", bot_description: "Change delivery dates and addresses with instant confirmation", bot_slug: "logistics-reschedule-delivery", category: "Logistics & Delivery" },
  { department_id: "696f0c704ac81400125ddb8d", bot_id: "696ded5c4ac81400125d8d5c", bot_name: "Logistics & Delivery - Damage/Loss Claim Intake", bot_description: "File claims for damaged or lost packages with photo upload", bot_slug: "logistics-damage-claim", category: "Logistics & Delivery" },
  { department_id: "696f0c704ac81400125ddb90", bot_id: "696ded5f4ac81400125d8d8f", bot_name: "Insurance - FNOL - First Notice of Loss Intake", bot_description: "Capture initial claim information quickly for faster processing", bot_slug: "insurance-fnol", category: "Healthcare" },
  { department_id: "696f0c714ac81400125ddb93", bot_id: "696ded624ac81400125d8dc2", bot_name: "Insurance - Claim Status Update Request", bot_description: "Check on existing claim status with detailed timeline", bot_slug: "insurance-claim-status", category: "Healthcare" },
  { department_id: "696f0c714ac81400125ddb96", bot_id: "696ded654ac81400125d8df1", bot_name: "Insurance - Quote / New Policy Lead Intake", bot_description: "Generate quotes and capture policy leads with instant estimates", bot_slug: "insurance-quote-policy", category: "Healthcare" },
  { department_id: "696f0c724ac81400125ddb99", bot_id: "696ded684ac81400125d8e24", bot_name: "Hospitality & Hotels - Reservation Request", bot_description: "Book hotel rooms and accommodations with availability check", bot_slug: "hospitality-reservation", category: "Travel & Hospitality" },
  { department_id: "696f0c724ac81400125ddb9c", bot_id: "696ded6b4ac81400125d8e57", bot_name: "Hospitality & Hotels - Check-in / Late Arrival", bot_description: "Handle check-in and late arrival notifications seamlessly", bot_slug: "hospitality-checkin", category: "Travel & Hospitality" },
  { department_id: "696f0c734ac81400125ddb9f", bot_id: "696ded6e4ac81400125d8e86", bot_name: "Hospitality & Hotels - Guest Request / Concierge", bot_description: "Fulfill guest requests and provide concierge services 24/7", bot_slug: "hospitality-concierge", category: "Travel & Hospitality" },
  { department_id: "696f0c734ac81400125ddba2", bot_id: "696ded704ac81400125d8eb5", bot_name: "Education / EdTech - Admissions Inquiry", bot_description: "Answer prospective student questions about programs and requirements", bot_slug: "education-admissions", category: "Education" },
  { department_id: "696f0c744ac81400125ddba5", bot_id: "696ded734ac81400125d8ee8", bot_name: "Education / EdTech - Enrollment / Course Registration Help", bot_description: "Guide students through enrollment and course registration", bot_slug: "education-enrollment", category: "Education" },
  { department_id: "696f0c744ac81400125ddba8", bot_id: "696ded774ac81400125d8f1b", bot_name: "Education / EdTech - Student Support / Financial Aid Routing", bot_description: "Route students to appropriate support services and financial aid", bot_slug: "education-student-support", category: "Banking & Finance" },
  { department_id: "696f0c754ac81400125ddbab", bot_id: "696ded7a4ac81400125d8f4e", bot_name: "Telecom - Billing Question / Plan Change", bot_description: "Handle billing inquiries and plan changes with instant updates", bot_slug: "telecom-billing-plan", category: "Telecom" },
  { department_id: "696f0c764ac81400125ddbae", bot_id: "696ded7d4ac81400125d8f81", bot_name: "Telecom - Network Troubleshooting / Outage Intake", bot_description: "Diagnose network issues and report outages with status updates", bot_slug: "telecom-network-troubleshooting", category: "Telecom" },
  { department_id: "696f0c764ac81400125ddbb1", bot_id: "696ded804ac81400125d8fb4", bot_name: "Telecom - SIM Activation / eSIM Setup Help", bot_description: "Activate SIM cards and set up eSIM with step-by-step guidance", bot_slug: "telecom-sim-activation", category: "Telecom" },
  { department_id: "696f0c774ac81400125ddbb4", bot_id: "696ded824ac81400125d8fe7", bot_name: "AI Helpdesk Triage Console", bot_description: "Menu-driven IT triage: troubleshoot, escalate, or draft a status update", bot_slug: "ai-helpdesk-triage", category: "Customer Support" },
  { department_id: "696f0c774ac81400125ddbb7", bot_id: "696ded854ac81400125d901a", bot_name: "Customer Support Deflection Desk", bot_description: "Routes common support topics and generates handoff-ready summaries", bot_slug: "support-deflection-desk", category: "Customer Support" },
  { department_id: "696f0c784ac81400125ddbba", bot_id: "696ded884ac81400125d9061", bot_name: "Sales Assistant Router", bot_description: "Qualify leads, handle objections, and produce CRM-ready handoffs", bot_slug: "sales-assistant-router", category: "Sales" },
  { department_id: "696f0c784ac81400125ddbbd", bot_id: "696ded8b4ac81400125d90a0", bot_name: "E-commerce Ops Console", bot_description: "Track orders, handle returns, and draft customer-friendly updates", bot_slug: "ecommerce-ops-console", category: "E-commerce & Retail" },
  { department_id: "696f0c794ac81400125ddbc0", bot_id: "696ded8e4ac81400125d90e3", bot_name: "SaaS Customer Success Menu", bot_description: "Onboarding, churn save, and success follow-ups in one place", bot_slug: "saas-customer-success", category: "General" },
  { department_id: "696f0c794ac81400125ddbc3", bot_id: "696ded904ac81400125d911a", bot_name: "HR Hiring Assistant Menu", bot_description: "Candidate screening and interview scheduling workflows", bot_slug: "hr-hiring-assistant", category: "HR & Recruiting" },
  { department_id: "696f0c7a4ac81400125ddbc6", bot_id: "696ded934ac81400125d9159", bot_name: "Security & Compliance Menu", bot_description: "Security incident intake, compliance checklist, and evidence pack drafts", bot_slug: "security-compliance-menu", category: "Security & Compliance" },
  { department_id: "696f0c7a4ac81400125ddbc9", bot_id: "696ded964ac81400125d9198", bot_name: "Operations Dispatcher Menu", bot_description: "Dispatch requests and generate work orders for field teams", bot_slug: "operations-dispatcher", category: "General" },
  { department_id: "696f0c7b4ac81400125ddbcc", bot_id: "696ded994ac81400125d91d7", bot_name: "Marketing Studio Menu", bot_description: "Campaign briefs, hooks, and content calendars on demand", bot_slug: "marketing-studio", category: "Marketing" },
  { department_id: "696f0c7b4ac81400125ddbcf", bot_id: "696ded9c4ac81400125d9216", bot_name: "Events & Community Menu", bot_description: "Event registrations, Q&A intake, and moderation tools", bot_slug: "events-community", category: "General" },
  { department_id: "696f0c7c4ac81400125ddbd2", bot_id: "696ded9f4ac81400125d925d", bot_name: "Bug Report Builder", bot_description: "Collect repro steps, environment, and logs for perfect bug tickets", bot_slug: "bug-report-builder", category: "Content Generation" },
  { department_id: "696f0c7d4ac81400125ddbd5", bot_id: "696deda24ac81400125d928c", bot_name: "Feature Request Spec Writer", bot_description: "Turn feature ideas into user stories and acceptance criteria", bot_slug: "feature-request-spec", category: "Content Generation" },
  { department_id: "696f0c7d4ac81400125ddbd8", bot_id: "696deda44ac81400125d92b7", bot_name: "Incident Report Builder", bot_description: "Standardize incident capture for ops and engineering teams", bot_slug: "incident-report-builder", category: "Security & Compliance" },
  { department_id: "696f0c7e4ac81400125ddbdb", bot_id: "696deda74ac81400125d92e6", bot_name: "Access Request Wizard", bot_description: "Collect least-privilege access request details securely", bot_slug: "access-request-wizard", category: "General" },
  { department_id: "696f0c7e4ac81400125ddbde", bot_id: "696dedaa4ac81400125d9315", bot_name: "Onboarding Checklist Builder", bot_description: "Create tailored onboarding checklists for new customers", bot_slug: "onboarding-checklist", category: "HR & Recruiting" },
  { department_id: "696f0c7f4ac81400125ddbe1", bot_id: "696dedad4ac81400125d9340", bot_name: "Integration Debug Intake", bot_description: "Collect integration details and propose fix plans", bot_slug: "integration-debug", category: "Technical & Dev Tools" },
  { department_id: "696f0c7f4ac81400125ddbe4", bot_id: "696dedb04ac81400125d936f", bot_name: "Webhook Troubleshooter", bot_description: "Debug webhook delivery failures with detailed diagnostics", bot_slug: "webhook-troubleshooter", category: "Technical & Dev Tools" },
  { department_id: "696f0c804ac81400125ddbe7", bot_id: "696dedb24ac81400125d939a", bot_name: "Refund & Returns Intake", bot_description: "Collect return details and draft customer replies", bot_slug: "refund-returns-intake", category: "General" },
  { department_id: "696f0c804ac81400125ddbea", bot_id: "696dedb54ac81400125d93c5", bot_name: "Order Tracking Update Drafter", bot_description: "Draft where-is-my-order responses with tracking details", bot_slug: "order-tracking-drafter", category: "E-commerce & Retail" },
  { department_id: "696f0c814ac81400125ddbed", bot_id: "696dedb84ac81400125d93f0", bot_name: "Churn Exit Interview", bot_description: "Capture churn reasons and suggest retention offers", bot_slug: "churn-exit-interview", category: "Customer Success" },
  { department_id: "696f0c814ac81400125ddbf0", bot_id: "696dedbb4ac81400125d941b", bot_name: "Proposal Scope Intake", bot_description: "Collect project scope and output tight scope summaries", bot_slug: "proposal-scope-intake", category: "General" },
  { department_id: "696f0c824ac81400125ddbf3", bot_id: "696dedbe4ac81400125d944a", bot_name: "SOW Outline Generator", bot_description: "Generate statement of work outlines from inputs", bot_slug: "sow-outline-generator", category: "Content Generation" },
  { department_id: "696f0c824ac81400125ddbf6", bot_id: "696dedc14ac81400125d9475", bot_name: "Meeting Notes Structurer", bot_description: "Turn raw notes into clean minutes and action items", bot_slug: "meeting-notes-structurer", category: "General" },
  { department_id: "696f0c834ac81400125ddbf9", bot_id: "696dedc34ac81400125d94a0", bot_name: "Release Notes Generator", bot_description: "Turn change bullets into polished release notes", bot_slug: "release-notes-generator", category: "Content Generation" },
  { department_id: "696f0c844ac81400125ddbfc", bot_id: "696dedc64ac81400125d94cb", bot_name: "Marketing Brief Builder", bot_description: "Turn vague requests into 1-page marketing briefs", bot_slug: "marketing-brief-builder", category: "Marketing" },
  { department_id: "696f0c844ac81400125ddbff", bot_id: "696dedc94ac81400125d94f6", bot_name: "Content Ideas Wizard", bot_description: "Generate content ideas and hooks for any topic", bot_slug: "content-ideas-wizard", category: "Marketing" },
  { department_id: "696f0c854ac81400125ddc02", bot_id: "696dedcc4ac81400125d9521", bot_name: "Security Incident Response", bot_description: "Capture incident details and output containment steps", bot_slug: "security-incident-response", category: "Security & Compliance" },
  { department_id: "696f0c854ac81400125ddc05", bot_id: "696dedcf4ac81400125d954c", bot_name: "SOC2 Evidence Checklist", bot_description: "Generate evidence request checklists for compliance", bot_slug: "soc2-evidence-checklist", category: "Security & Compliance" },
  { department_id: "696f0c864ac81400125ddc08", bot_id: "696dedd24ac81400125d9577", bot_name: "Partner Application Intake", bot_description: "Collect partner details and draft approval notes", bot_slug: "partner-application-intake", category: "General" },
  { department_id: "696f0c864ac81400125ddc0b", bot_id: "696dedd54ac81400125d95a2", bot_name: "Vendor Intake Wizard", bot_description: "Route vendor requests cleanly with proper categorization", bot_slug: "vendor-intake-wizard", category: "General" },
  { department_id: "696f0c874ac81400125ddc0e", bot_id: "696dedd74ac81400125d95cd", bot_name: "SLA & Support Hours Builder", bot_description: "Draft SLA snippets with coverage details", bot_slug: "sla-support-hours", category: "Customer Support" },
  { department_id: "696f0c874ac81400125ddc11", bot_id: "696dedda4ac81400125d95f8", bot_name: "Proposal Drafting Agent", bot_description: "Collect scope, draft proposals, and revise on request", bot_slug: "proposal-drafting-agent", category: "Content Generation" },
  { department_id: "696f0c884ac81400125ddc14", bot_id: "696deddd4ac81400125d962d", bot_name: "Customer Email Draft + Revise", bot_description: "Draft customer emails and revise on request", bot_slug: "customer-email-draft", category: "Content Generation" },
  { department_id: "696f0c884ac81400125ddc17", bot_id: "696dede04ac81400125d9663", bot_name: "Job Post Draft + Revise", bot_description: "Draft job posts and iterate until perfect", bot_slug: "job-post-draft", category: "Content Generation" },
  { department_id: "696f0c894ac81400125ddc1a", bot_id: "696dede34ac81400125d9698", bot_name: "Contract Clause Draft + Revise", bot_description: "Draft contract clauses and revise as needed", bot_slug: "contract-clause-draft", category: "Content Generation" },
  { department_id: "696f0c894ac81400125ddc1d", bot_id: "696dede54ac81400125d96cd", bot_name: "Press Release Draft + Revise", bot_description: "Draft press releases and refine messaging", bot_slug: "press-release-draft", category: "Marketing" },
  { department_id: "696f0c8a4ac81400125ddc20", bot_id: "696dede84ac81400125d9702", bot_name: "SOP Draft + Revise", bot_description: "Draft standard operating procedures and revise", bot_slug: "sop-draft", category: "Content Generation" },
  { department_id: "696f0c8b4ac81400125ddc23", bot_id: "696dedeb4ac81400125d9737", bot_name: "Client Update Draft + Revise", bot_description: "Draft project updates and refine communication", bot_slug: "client-update-draft", category: "Content Generation" },
  { department_id: "696f0c8b4ac81400125ddc26", bot_id: "696dedee4ac81400125d976c", bot_name: "Churn Save Message Draft + Revise", bot_description: "Draft retention messages and optimize offers", bot_slug: "churn-save-message", category: "Content Generation" },
  { department_id: "696f0c8c4ac81400125ddc29", bot_id: "696dedf14ac81400125d97a1", bot_name: "Meeting Agenda Draft + Revise", bot_description: "Draft meeting agendas and refine structure", bot_slug: "meeting-agenda-draft", category: "Content Generation" },
  { department_id: "696f0c8c4ac81400125ddc2c", bot_id: "696dedf34ac81400125d97d6", bot_name: "Support Macro Draft + Revise", bot_description: "Draft support macros and optimize responses", bot_slug: "support-macro-draft", category: "Customer Support" },
  { department_id: "696f0c8d4ac81400125ddc2f", bot_id: "696dedf64ac81400125d980b", bot_name: "Password Reset Troubleshooter", bot_description: "Decision tree for login problems with AI escalation", bot_slug: "password-reset-troubleshooter", category: "Troubleshooting" },
  { department_id: "696f0c8d4ac81400125ddc32", bot_id: "696dedf94ac81400125d983a", bot_name: "Checkout Failure Helper", bot_description: "Decision tree for payment failures with resolution steps", bot_slug: "checkout-failure-helper", category: "E-commerce & Retail" },
  { department_id: "696f0c8e4ac81400125ddc35", bot_id: "696dedfc4ac81400125d9869", bot_name: "Shipping Issue Resolver", bot_description: "Decision tree for delivery issues with carrier lookup", bot_slug: "shipping-issue-resolver", category: "E-commerce & Retail" },
  { department_id: "696f0c8e4ac81400125ddc38", bot_id: "696dedff4ac81400125d9898", bot_name: "App Crash Helper", bot_description: "Decision tree for app crashes with diagnostic collection", bot_slug: "app-crash-helper", category: "Troubleshooting" },
  { department_id: "696f0c8f4ac81400125ddc3b", bot_id: "696dee024ac81400125d98cf", bot_name: "Account Cancellation Assistant", bot_description: "Decision tree for cancellations with retention offers", bot_slug: "account-cancellation-assistant", category: "Customer Success" },
  { department_id: "696f0c8f4ac81400125ddc3e", bot_id: "696dee044ac81400125d9906", bot_name: "NPS Survey & Follow-up", bot_description: "Collect NPS and route detractors vs promoters appropriately", bot_slug: "nps-survey-followup", category: "Customer Success" },
  { department_id: "696f0c904ac81400125ddc41", bot_id: "696dee074ac81400125d993d", bot_name: "Static FAQ Menu", bot_description: "Lightweight menu of FAQs without AI complexity", bot_slug: "static-faq-menu", category: "General" },
  { department_id: "696f0c904ac81400125ddc44", bot_id: "696dee0a4ac81400125d995c", bot_name: "Support Deflection + Escalation", bot_description: "AI deflection first, then handoff summary if unresolved", bot_slug: "support-deflection-escalation", category: "Customer Support" },
  { department_id: "696f0c914ac81400125ddc47", bot_id: "696dee0d4ac81400125d9993", bot_name: "General Automation Intake Agent", bot_description: "Ask clarifying questions and propose automation plans", bot_slug: "general-automation-intake", category: "General" }
];

export function getBotBySlug(slug: string): Bot | undefined {
  return bots.find(b => b.bot_slug === slug);
}

export function getBotsByCategory(category: string): Bot[] {
  return bots.filter(b => b.category === category);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return Object.values(categories).find(c => c.slug === slug);
}

export function getCategoryBots(categoryName: string): Bot[] {
  return bots.filter(b => b.category === categoryName);
}

export function getAllCategories(): Category[] {
  return Object.values(categories);
}

export function searchBots(query: string): Bot[] {
  const lowerQuery = query.toLowerCase();
  return bots.filter(b =>
    b.bot_name.toLowerCase().includes(lowerQuery) ||
    b.bot_description.toLowerCase().includes(lowerQuery) ||
    b.category.toLowerCase().includes(lowerQuery)
  );
}
