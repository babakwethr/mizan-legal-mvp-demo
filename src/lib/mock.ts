export const MOCK_DATA = {
  user: {
    name: "Sarah Al-Mansouri",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    visaDaysLeft: 23,
    status: "Resident",
    email: "sarah.al@example.com",
    role: "consumer"
  },
  lawyer: {
    name: "Adv. Kareem Hadid",
    firm: "Hadid & Partners",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kareem",
    specialty: "Corporate & Real Estate Law",
    leadsToday: 127
  },
  cases: [
    { 
      id: "DXB-2024-1847", 
      title: "Labor Dispute: Unpaid Salaries", 
      status: "In Progress", 
      authority: "MOHRE / Dubai Courts", 
      lastUpdate: "2 days ago",
      riskLevel: "Low",
      nextAction: "Hearing scheduled for April 15th"
    },
    { 
      id: "AD-2024-9923", 
      title: "Tenancy Contract Dispute", 
      status: "Pending Mediation", 
      authority: "RDC Dubai", 
      lastUpdate: "1 week ago",
      riskLevel: "Medium",
      nextAction: "Waiting for landlord's response"
    }
  ],
  deadlines: [
    { title: "Resident Visa Expiry", date: "Apr 28, 2024", days: 23, type: "urgent", category: "GDRFA" },
    { title: "Health Insurance", date: "May 12, 2024", days: 37, type: "warning", category: "DHA" },
    { title: "Ejari Renewal", date: "Jun 05, 2024", days: 61, type: "info", category: "DLD" }
  ],
  vault: [
    { title: "Passport Scan.pdf", size: "1.2 MB", date: "Jan 12, 2024", tags: ["Primary", "ID"] },
    { title: "Labor Contract.pdf", size: "3.4 MB", date: "Feb 05, 2024", tags: ["Employment"] },
    { title: "Birth Certificate.pdf", size: "2.1 MB", date: "Jan 12, 2024", tags: ["Verified"] }
  ],
  leads: [
    { id: 1, name: "Ahmed Al-Khalidi", category: "Labor dispute", time: "2 min ago", status: "New", initials: "AK", potential: "High", fee: "5,000+" },
    { id: 2, name: "Riya Patel", category: "Tenancy", time: "1 hr ago", status: "Review", initials: "RP", potential: "Medium", fee: "2,500" },
    { id: 3, name: "Sara Lee", category: "Debt recovery", time: "3 hrs", status: "Done", initials: "SL", potential: "Low", fee: "10,000+" }
  ],
  services: [
    { id: 1, title: "Visa Renewal", category: "GDRFA · Residency", fee: "70", color: "#ECFDF5", icon: "FileText" },
    { id: 2, title: "Emirates ID Renewal", category: "ICA · Identity", fee: "50", color: "#EEF2FF", icon: "CreditCard" },
    { id: 3, title: "Ejari Registration", category: "DLD · Housing", fee: "60", color: "#ECFDF5", icon: "Home" },
    { id: 4, title: "Labor Complaint", category: "MOHRE · Employment", fee: "80", color: "#FEF3C7", icon: "Gavel" },
    { id: 5, title: "Family Sponsorship", category: "GDRFA · Family", fee: "150", color: "#FDF2F8", icon: "Users" },
    { id: 6, title: "Golden Visa App", category: "Pro Tech · Elite", fee: "500", color: "#FFFBEB", icon: "Star" },
    { id: 7, title: "Trade License", category: "DED · Business", fee: "1200", color: "#F0FDFA", icon: "Briefcase" },
    { id: 8, title: "Utility Connection", category: "DEWA · Utility", fee: "40", color: "#EFF6FF", icon: "Zap" },
    { id: 9, title: "Traffic Fine Waiver", category: "RTA · Transport", fee: "0", color: "#FEF2F2", icon: "AlertTriangle" },
    { id: 10, title: "Legal Will", category: "DIFC · Private", fee: "2500", color: "#F5F3FF", icon: "Shield" }
  ],
  community: [
    { author: "Zaid H.", text: "Can I renew my business visa if my trade license is expired?", answers: 12, region: "Dubai" },
    { author: "Maria S.", text: "How to apply for 5-year multi-entry tourist visa for parents?", answers: 5, region: "Abu Dhabi" },
    { author: "Kevin L.", text: "Landlord wants a 15% increase. Is there a cap in Sharjah?", answers: 28, region: "Sharjah" }
  ],
  news: [
    { title: "New Labor Law Updates 2024", source: "MOHRE", time: "1 day ago", trend: "Important" },
    { title: "Golden Visa for Blue-Collar Workers", source: "The National", time: "4 hours ago", trend: "Trending" },
    { title: "Dubai Real Estate: RDC Rules Change", source: "Gulf News", time: "2 days ago", trend: "Must Read" }
  ]
};
