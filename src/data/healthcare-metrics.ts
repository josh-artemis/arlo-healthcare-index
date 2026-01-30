// Canadian Healthcare Index - Data
// All data points sourced from authoritative Canadian health organizations

export interface Metric {
  value: number;
  displayValue: string;
  label: string;
  description: string;
  source: string;
  sourceUrl?: string;
  trend?: 'up' | 'down' | 'stable';
  category: 'wait-times' | 'provider-crisis' | 'provincial' | 'opportunity';
}

export interface ProvincialData {
  code: string;
  name: string;
  waitWeeks: number;
  withoutDoctor: number; // percentage
  perCapitaSpending: number;
}

// Hero Stats - The big numbers
export const heroStats: Metric[] = [
  {
    value: 5900000,
    displayValue: "5.9M",
    label: "Canadians without a family doctor",
    description: "Nearly 6 million Canadians lack access to primary care",
    source: "CMA 2025",
    sourceUrl: "https://www.cma.ca/",
    category: 'provider-crisis'
  },
  {
    value: 28.6,
    displayValue: "28.6",
    label: "weeks median wait time",
    description: "From GP referral to specialist treatment",
    source: "Fraser Institute 2025",
    sourceUrl: "https://www.fraserinstitute.org/studies/waiting-your-turn-wait-times-for-health-care-in-canada-2025",
    category: 'wait-times'
  },
  {
    value: 16100000,
    displayValue: "16.1M",
    label: "ER visits annually",
    description: "Many of which could be handled in primary care",
    source: "CIHI NACRS 2024-25",
    sourceUrl: "https://www.cihi.ca/",
    category: 'wait-times'
  },
  {
    value: 46,
    displayValue: "46%",
    label: "physician burnout rate",
    description: "Nearly half of Canadian physicians report high burnout",
    source: "CMA Wellness Hub",
    sourceUrl: "https://www.cma.ca/physician-wellness-hub",
    category: 'provider-crisis'
  }
];

// Wait Times & Access
export const waitTimesMetrics: Metric[] = [
  {
    value: 28.6,
    displayValue: "28.6 weeks",
    label: "Median wait time",
    description: "From GP referral to specialist treatment",
    source: "Fraser Institute 2025",
    category: 'wait-times'
  },
  {
    value: 27,
    displayValue: "27%",
    label: "Same-day appointment access",
    description: "Only 1 in 4 Canadians can see a doctor same-day when sick",
    source: "CIHI Taking the Pulse 2025",
    category: 'wait-times'
  },
  {
    value: 16100000,
    displayValue: "16.1M",
    label: "Annual ER visits",
    description: "Emergency department visits across Canada",
    source: "CIHI NACRS 2024-25",
    category: 'wait-times'
  },
  {
    value: 2400000,
    displayValue: "2.4M",
    label: "Divertible ER visits",
    description: "15% of ER visits could be managed in primary care",
    source: "CIHI",
    category: 'wait-times'
  }
];

// Specialty Wait Times (in weeks)
export const specialtyWaitTimes = [
  { specialty: "Oncology (Cancer)", weeks: 4.5, color: "#D17134" },
  { specialty: "Cardiology", weeks: 12.4, color: "#D17134" },
  { specialty: "General Surgery", weeks: 16.8, color: "#D17134" },
  { specialty: "Neurology", weeks: 28.8, color: "#D17134" },
  { specialty: "Urology", weeks: 32.2, color: "#D17134" },
  { specialty: "Ophthalmology", weeks: 38.7, color: "#D17134" },
  { specialty: "Orthopedic Surgery", weeks: 52.2, color: "#D17134" }
];

// Historical Wait Time Trends
export const waitTimeTrends = [
  { year: "1993", weeks: 9.3 },
  { year: "1998", weeks: 14.1 },
  { year: "2003", weeks: 17.7 },
  { year: "2008", weeks: 17.3 },
  { year: "2013", weeks: 18.2 },
  { year: "2018", weeks: 19.8 },
  { year: "2023", weeks: 27.7 },
  { year: "2025", weeks: 28.6 }
];

// Provider Crisis
export const providerCrisisMetrics: Metric[] = [
  {
    value: 5900000,
    displayValue: "5.9M",
    label: "Without family doctor",
    description: "Canadians who lack a regular family physician",
    source: "CMA 2025",
    category: 'provider-crisis'
  },
  {
    value: 22823,
    displayValue: "22,823",
    label: "Family physician shortage",
    description: "The gap between need and available family doctors",
    source: "Health Canada 2024",
    category: 'provider-crisis'
  },
  {
    value: 46,
    displayValue: "46%",
    label: "Physicians with high burnout",
    description: "Nearly half of doctors report burnout symptoms",
    source: "CMA Wellness Hub",
    category: 'provider-crisis'
  },
  {
    value: 52,
    displayValue: "52%",
    label: "Ontario MDs considering retirement",
    description: "Planning to retire, reduce hours, or leave in 5 years",
    source: "OMA December 2023",
    category: 'provider-crisis'
  },
  {
    value: 27.9,
    displayValue: "27.9%",
    label: "Med grads choosing family medicine",
    description: "Down from 31.4% - fewer graduates entering primary care",
    source: "CFPC CaRMS",
    trend: 'down',
    category: 'provider-crisis'
  },
  {
    value: 100000,
    displayValue: "100,000+",
    label: "Projected nurse shortage by 2030",
    description: "Canada faces a critical nursing workforce gap",
    source: "CNA",
    category: 'provider-crisis'
  }
];

// Burnout Statistics
export const burnoutStats = [
  { label: "High burnout", value: 46, color: "#D17134" },
  { label: "Experienced harassment", value: 74, color: "#F9C510" },
  { label: "Considering leaving", value: 52, color: "#D17134" }
];

// Provincial Data
export const provincialData: ProvincialData[] = [
  { code: "ON", name: "Ontario", waitWeeks: 19.2, withoutDoctor: 12.4, perCapitaSpending: 5073 },
  { code: "QC", name: "Quebec", waitWeeks: 22.7, withoutDoctor: 14.8, perCapitaSpending: 5431 },
  { code: "BC", name: "British Columbia", waitWeeks: 27.6, withoutDoctor: 18.2, perCapitaSpending: 5478 },
  { code: "AB", name: "Alberta", waitWeeks: 22.9, withoutDoctor: 16.1, perCapitaSpending: 5842 },
  { code: "MB", name: "Manitoba", waitWeeks: 33.3, withoutDoctor: 15.8, perCapitaSpending: 5892 },
  { code: "SK", name: "Saskatchewan", waitWeeks: 35.8, withoutDoctor: 14.2, perCapitaSpending: 5634 },
  { code: "NS", name: "Nova Scotia", waitWeeks: 51.1, withoutDoctor: 22.1, perCapitaSpending: 5897 },
  { code: "NB", name: "New Brunswick", waitWeeks: 60.9, withoutDoctor: 21.4, perCapitaSpending: 5642 },
  { code: "NL", name: "Newfoundland & Labrador", waitWeeks: 31.4, withoutDoctor: 19.6, perCapitaSpending: 6213 },
  { code: "PE", name: "Prince Edward Island", waitWeeks: 44.3, withoutDoctor: 18.9, perCapitaSpending: 5567 },
  { code: "NT", name: "Northwest Territories", waitWeeks: 28.0, withoutDoctor: 16.5, perCapitaSpending: 15234 },
  { code: "YT", name: "Yukon", waitWeeks: 25.0, withoutDoctor: 14.8, perCapitaSpending: 12456 },
  { code: "NU", name: "Nunavut", waitWeeks: 32.0, withoutDoctor: 24.3, perCapitaSpending: 18932 }
];

// Provincial Comparison Stats
export const provincialComparison = {
  fastest: {
    province: "Ontario",
    weeks: 19.2,
    source: "Fraser Institute 2025"
  },
  slowest: {
    province: "New Brunswick",
    weeks: 60.9,
    source: "Fraser Institute 2025"
  },
  gap: {
    weeks: 41.7,
    multiplier: "3x",
    description: "New Brunswick waits are 3x longer than Ontario"
  }
};

// The Opportunity - Market Data
export const opportunityMetrics: Metric[] = [
  {
    value: 4900000000,
    displayValue: "$4.9B",
    label: "Telehealth market (2023)",
    description: "Current Canadian telehealth market size",
    source: "Grand View Research",
    category: 'opportunity'
  },
  {
    value: 17100000000,
    displayValue: "$17.1B",
    label: "Telehealth market (2030)",
    description: "Projected market at 19.6% CAGR",
    source: "Grand View Research",
    category: 'opportunity'
  },
  {
    value: 40,
    displayValue: "40%",
    label: "Virtual care adoption",
    description: "Share of healthcare visits conducted virtually post-pandemic",
    source: "CIHI 2021",
    category: 'opportunity'
  },
  {
    value: 9,
    displayValue: "9%",
    label: "Virtual-manageable ER visits",
    description: "ER visits that could be handled through telehealth",
    source: "CIHI",
    category: 'opportunity'
  }
];

// Market Growth Data
export const marketGrowthData = [
  { year: "2023", value: 4.9 },
  { year: "2024", value: 5.9 },
  { year: "2025", value: 7.0 },
  { year: "2026", value: 8.4 },
  { year: "2027", value: 10.0 },
  { year: "2028", value: 12.0 },
  { year: "2029", value: 14.3 },
  { year: "2030", value: 17.1 }
];

// ER Visit Breakdown
export const erVisitBreakdown = [
  {
    category: "Could be primary care",
    percentage: 15,
    visits: 2400000,
    color: "#D17134"
  },
  {
    category: "Could be virtual",
    percentage: 9,
    visits: 1449000,
    color: "#F9C510"
  },
  {
    category: "Requires ER",
    percentage: 76,
    visits: 12251000,
    color: "#e5e5e5"
  }
];

// All Sources for citation
export const sources = {
  fraserInstitute: {
    name: "Fraser Institute",
    study: "Waiting Your Turn: Wait Times for Health Care in Canada, 2025",
    url: "https://www.fraserinstitute.org/studies/waiting-your-turn-wait-times-for-health-care-in-canada-2025"
  },
  cma: {
    name: "Canadian Medical Association",
    study: "CMA Physician Data 2025",
    url: "https://www.cma.ca/"
  },
  cihi: {
    name: "Canadian Institute for Health Information",
    study: "Taking the Pulse 2025 / NACRS 2024-25",
    url: "https://www.cihi.ca/"
  },
  healthCanada: {
    name: "Health Canada",
    study: "Health Workforce Planning 2024",
    url: "https://www.canada.ca/en/health-canada.html"
  },
  oma: {
    name: "Ontario Medical Association",
    study: "Physician Survey December 2023",
    url: "https://www.oma.org/"
  },
  grandViewResearch: {
    name: "Grand View Research",
    study: "Canada Telehealth Market Report 2023-2030",
    url: "https://www.grandviewresearch.com/"
  },
  cna: {
    name: "Canadian Nurses Association",
    study: "Nursing Workforce Projections",
    url: "https://cna-aiic.ca/"
  },
  cfpc: {
    name: "College of Family Physicians of Canada",
    study: "CaRMS Match Data",
    url: "https://www.cfpc.ca/"
  }
};
