import type { LucideIcon } from "lucide-react"
import {
  Briefcase,
  Scale,
  Users,
  Lightbulb,
  Handshake,
  FileText,
  CheckCircle,
  XCircle,
  BarChart,
  ClipboardCheck,
} from "lucide-react"

export type Buyer = {
  id: string
  name: string
  company: string
  avatar: string
  location: string
  industries: string[]
  revenueRange: string
  investmentThesis: string
  fundingSource: string[]
  experience: string
  teamSize: string
  acquisitionGoals: string[]
  status: "pending" | "accepted" | "rejected"
}

export type Seller = {
  id: string
  name: string
  businessName: string
  avatar: string
  location: string
  industry: string
  annualRevenue: string
  reasonForSelling: string[]
  idealTimeline: string
  uniqueValueProp: string
  employeeCount: string
  assetsForSale: string[]
}

export type Deal = {
  id: string
  buyerId: string
  sellerId: string
  buyerName: string
  sellerName: string
  businessName: string
  status: "NDA" | "LOI" | "Due Diligence" | "Closing" | "Closed" | "Terminated"
  progress: number
  documents: {
    id: string
    name: string
    type: string
    uploadedBy: string
    date: string
    status: "pending" | "approved" | "rejected"
  }[]
  messages: {
    id: string
    sender: "buyer" | "seller" | "system"
    content: string
    timestamp: string
  }[]
  tasks: {
    id: string
    description: string
    assignedTo: "buyer" | "seller" | "both"
    dueDate: string
    completed: boolean
  }[]
}

export const buyers: Buyer[] = [
  {
    id: "b1",
    name: "Aman Singh",
    company: "Innovate Ventures",
    avatar: "/placeholder.svg?height=100&width=100",
    location: "San Francisco, CA",
    industries: ["Software", "Fintech", "AI"],
    revenueRange: "$5M - $20M",
    investmentThesis:
      "Seeking high-growth SaaS companies with strong recurring revenue and a clear path to profitability. Focus on disruptive technologies.",
    fundingSource: ["Venture Capital", "Private Equity"],
    experience: "5+ successful acquisitions in tech.",
    teamSize: "10-20",
    acquisitionGoals: ["Market Expansion", "Technology Acquisition"],
    status: "pending",
  },
  {
    id: "b2",
    name: "Bob Smith",
    company: "Growth Capital Partners",
    avatar: "/placeholder.svg?height=100&width=100",
    location: "New York, NY",
    industries: ["E-commerce", "Consumer Goods"],
    revenueRange: "$1M - $5M",
    investmentThesis:
      "Acquiring established e-commerce brands with loyal customer bases and potential for direct-to-consumer growth.",
    fundingSource: ["Angel Investors", "Bank Loans"],
    experience: "3 acquisitions in retail.",
    teamSize: "1-5",
    acquisitionGoals: ["Synergy", "Brand Portfolio Expansion"],
    status: "pending",
  },
  {
    id: "b3",
    name: "Carol White",
    company: "Strategic Holdings",
    avatar: "/placeholder.svg?height=100&width=100",
    location: "Austin, TX",
    industries: ["Healthcare", "Biotech"],
    revenueRange: "$20M - $50M",
    investmentThesis:
      "Investing in innovative healthcare solutions, particularly those with strong IP and regulatory approvals.",
    fundingSource: ["Private Equity", "Strategic Partners"],
    experience: "10+ years in M&A, 7 healthcare deals.",
    teamSize: "20+",
    acquisitionGoals: ["Strategic Fit", "Market Leadership"],
    status: "pending",
  },
]

export const sellers: Seller[] = [
  {
    id: "s1",
    name: "Ishan Gupta",
    businessName: "Innovate Software Co.",
    avatar: "/placeholder.svg?height=100&width=100",
    location: "Seattle, WA",
    industry: "Software",
    annualRevenue: "$8M",
    reasonForSelling: ["Retirement", "New Venture"],
    idealTimeline: "6-12 months",
    uniqueValueProp: "Proprietary AI-driven analytics platform with recurring revenue.",
    employeeCount: "21-50",
    assetsForSale: ["Customer List", "Intellectual Property (IP)", "Employees"],
  },
  {
    id: "s2",
    name: "Jane Miller",
    businessName: "Eco-Friendly Goods Co.",
    avatar: "/placeholder.svg?height=100&width=100",
    location: "Portland, OR",
    industry: "E-commerce",
    annualRevenue: "$3M",
    reasonForSelling: ["Strategic Shift"],
    idealTimeline: "3-6 months",
    uniqueValueProp: "Strong brand loyalty and sustainable supply chain.",
    employeeCount: "6-20",
    assetsForSale: ["Brand & Trademarks", "Customer List", "Inventory"],
  },
  {
    id: "s3",
    name: "David Lee",
    businessName: "Precision Manufacturing Inc.",
    avatar: "/placeholder.svg?height=100&width=100",
    location: "Chicago, IL",
    industry: "Manufacturing",
    annualRevenue: "$25M",
    reasonForSelling: ["Lack of Capital"],
    idealTimeline: "12+ months",
    uniqueValueProp: "Specialized machinery and long-term client contracts.",
    employeeCount: "51-200",
    assetsForSale: ["Equipment/Inventory", "Real Estate", "Contracts & Agreements"],
  },
]

export const deals: Deal[] = [
  {
    id: "d1",
    buyerId: "b1",
    sellerId: "s1",
    buyerName: "Aman Raj",
    sellerName: "Innovate Software Co.",
    businessName: "Innovate Software Co.",
    status: "Due Diligence",
    progress: 60,
    documents: [
      {
        id: "doc1",
        name: "NDA_InnovateSoftware.pdf",
        type: "Legal",
        uploadedBy: "seller",
        date: "2024-07-10",
        status: "approved",
      },
      {
        id: "doc2",
        name: "LOI_InnovateSoftware.pdf",
        type: "Legal",
        uploadedBy: "buyer",
        date: "2024-07-15",
        status: "approved",
      },
      {
        id: "doc3",
        name: "2023_Financials.xlsx",
        type: "Financial",
        uploadedBy: "seller",
        date: "2024-07-20",
        status: "pending",
      },
      {
        id: "doc4",
        name: "Customer_Contracts.zip",
        type: "Operational",
        uploadedBy: "seller",
        date: "2024-07-22",
        status: "pending",
      },
    ],
    messages: [
      {
        id: "msg1",
        sender: "system",
        content: "Deal initiated between Sumit and Innovate Software Co.",
        timestamp: "2024-07-08T10:00:00Z",
      },
      {
        id: "msg2",
        sender: "buyer",
        content: "Thanks for initiating! We've reviewed your profile and are excited to move forward.",
        timestamp: "2024-07-08T10:05:00Z",
      },
      {
        id: "msg3",
        sender: "seller",
        content: "Great! I've uploaded the NDA for your review.",
        timestamp: "2024-07-10T11:30:00Z",
      },
      {
        id: "msg4",
        sender: "buyer",
        content: "NDA signed. We've sent over our Letter of Intent.",
        timestamp: "2024-07-15T14:00:00Z",
      },
      {
        id: "msg5",
        sender: "seller",
        content: "LOI accepted. I've uploaded the 2023 financials and customer contracts for due diligence.",
        timestamp: "2024-07-22T09:00:00Z",
      },
    ],
    tasks: [
      {
        id: "task1",
        description: "Review and sign NDA",
        assignedTo: "buyer",
        dueDate: "2024-07-12",
        completed: true,
      },
      {
        id: "task2",
        description: "Send Letter of Intent (LOI)",
        assignedTo: "buyer",
        dueDate: "2024-07-16",
        completed: true,
      },
      {
        id: "task3",
        description: "Upload 2023 Financial Statements",
        assignedTo: "seller",
        dueDate: "2024-07-21",
        completed: true,
      },
      {
        id: "task4",
        description: "Upload Customer Contracts",
        assignedTo: "seller",
        dueDate: "2024-07-23",
        completed: true,
      },
      {
        id: "task5",
        description: "Review Financials and prepare questions",
        assignedTo: "buyer",
        dueDate: "2024-07-30",
        completed: false,
      },
      {
        id: "task6",
        description: "Schedule initial due diligence call",
        assignedTo: "both",
        dueDate: "2024-07-28",
        completed: false,
      },
    ],
  },
  {
    id: "d2",
    buyerId: "b2",
    sellerId: "s2",
    buyerName: "Bob Smith",
    sellerName: "Eco-Friendly Goods Co.",
    businessName: "Green Living Store",
    status: "LOI",
    progress: 40,
    documents: [
      {
        id: "doc5",
        name: "NDA_GreenLiving.pdf",
        type: "Legal",
        uploadedBy: "seller",
        date: "2024-08-01",
        status: "approved",
      },
      {
        id: "doc6",
        name: "LOI_GreenLiving_Draft.pdf",
        type: "Legal",
        uploadedBy: "buyer",
        date: "2024-08-05",
        status: "pending",
      },
    ],
    messages: [
      {
        id: "msg6",
        sender: "system",
        content: "Deal initiated between Bob Smith and Eco-Friendly Goods Co.",
        timestamp: "2024-07-30T15:00:00Z",
      },
      {
        id: "msg7",
        sender: "seller",
        content: "Hi Bob, thanks for your interest! NDA is attached.",
        timestamp: "2024-08-01T09:00:00Z",
      },
      {
        id: "msg8",
        sender: "buyer",
        content: "NDA signed. We're drafting the LOI now, should be over by end of day.",
        timestamp: "2024-08-05T11:00:00Z",
      },
    ],
    tasks: [
      {
        id: "task7",
        description: "Review and sign NDA",
        assignedTo: "buyer",
        dueDate: "2024-08-03",
        completed: true,
      },
      {
        id: "task8",
        description: "Draft and send LOI",
        assignedTo: "buyer",
        dueDate: "2024-08-05",
        completed: false,
      },
      {
        id: "task9",
        description: "Review LOI",
        assignedTo: "seller",
        dueDate: "2024-08-07",
        completed: false,
      },
    ],
  },
]

export const navItems: {
  name: string
  href: string
  icon: LucideIcon
  roles: ("buyer" | "seller")[]
}[] = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: BarChart,
    roles: ["buyer", "seller"],
  },
  {
    name: "Browse Buyers",
    href: "/buyers",
    icon: Users,
    roles: ["seller"],
  },
  {
    name: "My Deals",
    href: "/deals",
    icon: Handshake,
    roles: ["buyer", "seller"],
  },
  {
    name: "Profile",
    href: "/profile",
    icon: Briefcase,
    roles: ["buyer", "seller"],
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Lightbulb,
    roles: ["buyer", "seller"],
  },
]

export const dealStages = [
  { name: "NDA", icon: FileText },
  { name: "LOI", icon: ClipboardCheck },
  { name: "Due Diligence", icon: Scale },
  { name: "Closing", icon: Handshake },
  { name: "Closed", icon: CheckCircle },
  { name: "Terminated", icon: XCircle },
]
