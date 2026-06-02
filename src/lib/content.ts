import type { LucideIcon } from "lucide-react";
import {
  UserPlus,
  Users,
  GitBranch,
  Video,
  Plug,
  Zap,
  UserSearch,
  Brain,
  Building2,
  Store,
  Megaphone,
  TrendingUp,
  Headphones,
  Briefcase,
  Boxes,
  Settings,
  Crown,
  Mail,
  HardDrive,
  FileText,
  Sheet,
  Calendar,
  MessageSquare,
  NotebookPen,
  Network,
  Phone,
  Linkedin,
  Database,
  Code2,
} from "lucide-react";

export const TAGLINE = "Where AI Becomes Your Team";

export const CONSOLE_LOGIN_URL = "https://console.foundros.space/login";

export type Accent =
  | "blue"
  | "purple"
  | "green"
  | "orange"
  | "teal"
  | "red"
  | "indigo"
  | "pink";

export const accentText: Record<Accent, string> = {
  blue: "text-ios-blue",
  purple: "text-ios-purple",
  green: "text-ios-green",
  orange: "text-ios-orange",
  teal: "text-ios-teal",
  red: "text-ios-red",
  indigo: "text-ios-indigo",
  pink: "text-ios-pink",
};

export const accentBg: Record<Accent, string> = {
  blue: "bg-ios-blue/10",
  purple: "bg-ios-purple/10",
  green: "bg-ios-green/10",
  orange: "bg-ios-orange/10",
  teal: "bg-ios-teal/10",
  red: "bg-ios-red/10",
  indigo: "bg-ios-indigo/10",
  pink: "bg-ios-pink/10",
};

export type Feature = {
  id: string;
  icon: LucideIcon;
  title: string;
  accent: Accent;
  tagline: string;
  description: string;
  items: string[];
};

export const features: Feature[] = [
  {
    id: "create-employees",
    icon: UserPlus,
    title: "Create Employees",
    accent: "blue",
    tagline: "Design your workforce",
    description:
      "Build AI employees with custom names, roles, personalities, voices, and avatars — each with their own goals, permissions, and knowledge.",
    items: [
      "Custom names & avatars",
      "Roles and departments",
      "Personality traits & voice",
      "Goals, KPIs & permissions",
      "Knowledge & training data",
    ],
  },
  {
    id: "build-teams",
    icon: Users,
    title: "Build Teams",
    accent: "purple",
    tagline: "Assemble departments",
    description:
      "Create marketing, sales, support, HR, product, operations, or executive teams — or design a completely custom organization.",
    items: [
      "Marketing & Sales Teams",
      "Customer Support Teams",
      "HR & Product Teams",
      "Operations Teams",
      "Executive Leadership",
    ],
  },
  {
    id: "real-delegation",
    icon: GitBranch,
    title: "Real Delegation",
    accent: "green",
    tagline: "Leadership that operates",
    description:
      "Talk to your Chief of Staff. Your AI leadership automatically delegates work, assigns tasks, reviews outputs, and reports outcomes.",
    items: [
      "Delegates work automatically",
      "Assigns & tracks tasks",
      "Reviews outputs",
      "Escalates blockers",
      "Reports outcomes",
    ],
  },
  {
    id: "join-meetings",
    icon: Video,
    title: "Join Meetings",
    accent: "orange",
    tagline: "Available 24/7",
    description:
      "Invite AI employees into meetings. They speak naturally, answer questions, take notes, and follow up automatically.",
    items: [
      "Speak naturally",
      "Answer questions",
      "Take notes & action items",
      "Follow up automatically",
      "Generate reports",
    ],
  },
  {
    id: "integrations",
    icon: Plug,
    title: "Work Across Your Tools",
    accent: "teal",
    tagline: "Where business happens",
    description:
      "Your AI workforce works where your business already operates — connected to the tools you use every day.",
    items: [
      "Gmail, Drive, Docs & Sheets",
      "Calendar & Slack",
      "Notion & HubSpot",
      "WhatsApp & LinkedIn",
      "CRM Systems & Internal APIs",
    ],
  },
  {
    id: "autopilot",
    icon: Zap,
    title: "Run on Autopilot",
    accent: "red",
    tagline: "Proactive, not reactive",
    description:
      "Your employees don't wait for commands. They proactively monitor opportunities, generate ideas, and manage operations 24/7.",
    items: [
      "Monitor opportunities",
      "Generate ideas & content",
      "Follow up leads",
      "Schedule meetings",
      "Manage inboxes & reports",
    ],
  },
];

export type TeamType = {
  icon: LucideIcon;
  name: string;
  accent: Accent;
  tasks: string[];
};

export const teamTypes: TeamType[] = [
  {
    icon: Megaphone,
    name: "Marketing Teams",
    accent: "purple",
    tasks: ["Social posts", "Blog writing", "SEO", "Email campaigns"],
  },
  {
    icon: TrendingUp,
    name: "Sales Teams",
    accent: "blue",
    tasks: ["Lead generation", "Outreach", "Follow-ups", "CRM updates"],
  },
  {
    icon: Headphones,
    name: "Customer Support Teams",
    accent: "green",
    tasks: ["Ticket handling", "Customer replies", "Escalations", "FAQs"],
  },
  {
    icon: Briefcase,
    name: "HR Teams",
    accent: "orange",
    tasks: ["Onboarding", "Policies", "Scheduling", "Culture"],
  },
  {
    icon: Boxes,
    name: "Product Teams",
    accent: "teal",
    tasks: ["Roadmaps", "Specs", "Feedback", "QA"],
  },
  {
    icon: Settings,
    name: "Operations Teams",
    accent: "indigo",
    tasks: ["Workflows", "Reporting", "Vendors", "Logistics"],
  },
  {
    icon: Crown,
    name: "Executive Leadership",
    accent: "pink",
    tasks: ["Strategy", "Delegation", "Reviews", "Decisions"],
  },
];

export type Differentiator = {
  id: string;
  icon: LucideIcon;
  title: string;
  accent: Accent;
  description: string;
  badge?: string;
  chips?: string[];
};

export const differentiators: Differentiator[] = [
  {
    id: "ai-hiring",
    icon: UserSearch,
    title: "AI Hiring",
    accent: "blue",
    description:
      'Create new employees by prompt: "Hire a LinkedIn growth manager for SaaS founders." FoundrOS automatically generates the name, avatar, voice, skills, department, responsibilities, and KPIs.',
    chips: ["Name", "Avatar", "Voice", "Skills", "Department", "KPIs"],
  },
  {
    id: "company-memory",
    icon: Brain,
    title: "Company Memory",
    accent: "purple",
    description:
      "Every employee shares company knowledge, customer knowledge, documents, meetings, decisions, and strategy. No context loss — ever.",
    chips: [
      "Company knowledge",
      "Customer knowledge",
      "Documents",
      "Meetings",
      "Decisions",
      "Strategy",
    ],
  },
  {
    id: "autonomous-departments",
    icon: Building2,
    title: "Autonomous Departments",
    accent: "green",
    description:
      "Marketing runs social, SEO, and email campaigns. Sales handles lead gen, outreach, and CRM. Support manages tickets and escalations — all autonomously.",
  },
  {
    id: "ai-meeting-room",
    icon: Video,
    title: "AI Meeting Room",
    accent: "orange",
    badge: "Huge Differentiator",
    description:
      "A virtual office where employees join calls, talk to each other, debate decisions, present reports, and ask for approvals. Almost nobody is building a true multi-employee meeting experience.",
    chips: [
      "Join calls",
      "Talk to each other",
      "Debate decisions",
      "Present reports",
      "Ask for approvals",
    ],
  },
  {
    id: "marketplace",
    icon: Store,
    title: "Marketplace",
    accent: "teal",
    description:
      "Publish and install pre-built teams with one click — others can deploy proven organizations instantly.",
    chips: [
      "SaaS Growth Team",
      "Startup Fundraising Team",
      "School Outreach Team",
      "Customer Success Team",
    ],
  },
];

export const integrations: { icon: LucideIcon; name: string }[] = [
  { icon: Mail, name: "Gmail" },
  { icon: HardDrive, name: "Google Drive" },
  { icon: FileText, name: "Docs" },
  { icon: Sheet, name: "Sheets" },
  { icon: Calendar, name: "Calendar" },
  { icon: MessageSquare, name: "Slack" },
  { icon: NotebookPen, name: "Notion" },
  { icon: Network, name: "HubSpot" },
  { icon: Phone, name: "WhatsApp" },
  { icon: Linkedin, name: "LinkedIn" },
  { icon: Database, name: "CRM Systems" },
  { icon: Code2, name: "Internal APIs" },
];

export const orgLevels: { role: string; accent: Accent; note: string }[] = [
  { role: "Founder", accent: "indigo", note: "You — one human" },
  { role: "CEO AI", accent: "blue", note: "Owns strategy & vision" },
  { role: "Chief of Staff", accent: "purple", note: "Routes & delegates work" },
  { role: "Department Heads", accent: "teal", note: "Lead each function" },
  { role: "Specialists", accent: "green", note: "Execute the work" },
];

export const positioning = {
  dont: ["Agents", "Bots", "Assistants"],
  do: ["Employees", "Team Members", "Specialists", "Managers", "Executives"],
};

export const autopilotActions = [
  "Monitor opportunities",
  "Generate ideas",
  "Follow up leads",
  "Create content",
  "Track goals",
  "Schedule meetings",
  "Manage inboxes",
  "Produce reports",
];

export const audiences = [
  "Solo Founders",
  "Startups",
  "Agencies",
  "Creators",
  "Business Owners",
];
