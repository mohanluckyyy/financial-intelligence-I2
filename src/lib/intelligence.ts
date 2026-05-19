// Intelligence Layer for Financial Scoring and Anomaly Detection

export interface FinancialData {
  year: number;
  revenue: number;
  netProfit: number;
  assets: number;
  equity: number;
  liabilities: number;
  cashFlow: number;
  debt: number;
}

export interface Company {
  id: string;
  name: string;
  symbol: string;
  sector: string;
  description: string;
  financials: FinancialData[];
}

export interface AnalysisResult {
  healthScore: number; // 0-100
  riskLevel: 'Low' | 'Moderate' | 'High';
  metrics: {
    roe: number;
    debtToEquity: number;
    currentRatio: number;
    netMargin: number;
    cagr3Year: number;
  };
  pros: string[];
  cons: string[];
}

/**
 * Calculates a comprehensive Health Score (0-100) based on financial metrics.
 * Weighting: Profitability (40%), Leverage (30%), Growth (20%), Liquidity (10%)
 */
export function calculateHealthScore(company: Company): AnalysisResult {
  const latest = company.financials[company.financials.length - 1];
  const previous = company.financials[company.financials.length - 2];

  // 1. Profitability (ROE, Net Margin)
  const roe = (latest.netProfit / latest.equity) * 100;
  const netMargin = (latest.netProfit / latest.revenue) * 100;
  
  // 2. Leverage (Debt to Equity)
  const debtToEquity = latest.debt / latest.equity;

  // 3. Growth (3-Year Revenue CAGR)
  const fst = company.financials[0].revenue;
  const lst = latest.revenue;
  const n = company.financials.length - 1;
  const cagr = (Math.pow(lst / fst, 1/n) - 1) * 100;

  // 4. Liquidity (Basic Anomaly: Negative Cashflow)
  const liquidityScore = latest.cashFlow > 0 ? 100 : 20;

  // Final Scoring Logic
  let score = 0;
  score += Math.min(roe * 2.5, 40); // Max 40%
  score += Math.max(0, (1.5 - debtToEquity) * 20); // Penalize high debt, Max 30%
  score += Math.min(cagr * 1.5, 20); // Max 20%
  score += liquidityScore * 0.1; // Max 10%

  const fixedScore = Math.min(Math.max(Math.round(score), 0), 100);

  const pros = [];
  const cons = [];

  if (roe > 20) pros.push("Strong Return on Equity");
  if (debtToEquity < 0.5) pros.push("Healthy Debt-to-Equity Ratio");
  if (cagr > 15) pros.push("Robust Revenue Growth");
  
  if (debtToEquity > 1.5) cons.push("High leverage may pose risk");
  if (fixedScore < 40) cons.push("Multiple fundamental weaknesses detected");
  if (latest.cashFlow < 0) cons.push("Negative operating cash flow");

  return {
    healthScore: fixedScore,
    riskLevel: fixedScore > 75 ? 'Low' : fixedScore > 50 ? 'Moderate' : 'High',
    metrics: {
      roe: Number(roe.toFixed(2)),
      debtToEquity: Number(debtToEquity.toFixed(2)),
      currentRatio: Number((latest.assets / latest.liabilities).toFixed(2)),
      netMargin: Number(netMargin.toFixed(2)),
      cagr3Year: Number(cagr.toFixed(2)),
    },
    pros,
    cons
  };
}

// Seed Data for Nifty 100 Sandbox
export const NIFTY_100_SAMPLE: Company[] = [
  {
    id: "reliance",
    name: "Reliance Industries Ltd.",
    symbol: "RELIANCE",
    sector: "Energy",
    description: "Multinational conglomerate company headquartered in Mumbai, with businesses spanning energy, petrochemicals, natural gas, retail, telecommunications, mass media, and textiles.",
    financials: [
      { year: 2021, revenue: 539238, netProfit: 53739, assets: 1321212, equity: 700200, liabilities: 621012, cashFlow: 45000, debt: 257000 },
      { year: 2022, revenue: 699962, netProfit: 67845, assets: 1499128, equity: 790400, liabilities: 708728, cashFlow: 52000, debt: 266000 },
      { year: 2023, revenue: 879485, netProfit: 73670, assets: 1684320, equity: 890000, liabilities: 794320, cashFlow: 61000, debt: 290000 }
    ]
  },
  {
    id: "tcs",
    name: "Tata Consultancy Services",
    symbol: "TCS",
    sector: "IT Services",
    description: "Global leader in IT services, consulting & business solutions with a large network of innovation & delivery centers.",
    financials: [
      { year: 2021, revenue: 164177, netProfit: 32430, assets: 125000, equity: 86000, liabilities: 39000, cashFlow: 35000, debt: 2000 },
      { year: 2022, revenue: 191754, netProfit: 38327, assets: 145000, equity: 95000, liabilities: 50000, cashFlow: 39000, debt: 2500 },
      { year: 2023, revenue: 225458, netProfit: 42147, assets: 160000, equity: 105000, liabilities: 55000, cashFlow: 44000, debt: 3000 }
    ]
  },
  {
    id: "hdfc",
    name: "HDFC Bank",
    symbol: "HDFCBANK",
    sector: "Banking",
    description: "India's largest private sector bank by assets and the world's tenth largest bank by market capitalization.",
    financials: [
      { year: 2021, revenue: 128552, netProfit: 31116, assets: 1799000, equity: 210000, liabilities: 1589000, cashFlow: 40000, debt: 1500000 },
      { year: 2022, revenue: 144841, netProfit: 36961, assets: 2068000, equity: 246000, liabilities: 1822000, cashFlow: 45000, debt: 1700000 },
      { year: 2023, revenue: 170753, netProfit: 44108, assets: 2466000, equity: 298000, liabilities: 2168000, cashFlow: 52000, debt: 2000000 }
    ]
  },
  {
    id: "infosys",
    name: "Infosys Ltd.",
    symbol: "INFY",
    sector: "IT Services",
    description: "Global consulting and IT services company with high margins and a large base of international clients.",
    financials: [
      { year: 2021, revenue: 100472, netProfit: 19351, assets: 95000, equity: 76000, liabilities: 19000, cashFlow: 22000, debt: 0 },
      { year: 2022, revenue: 121641, netProfit: 22110, assets: 110000, equity: 85000, liabilities: 25000, cashFlow: 25000, debt: 0 },
      { year: 2023, revenue: 146767, netProfit: 24095, assets: 125000, equity: 95000, liabilities: 30000, cashFlow: 28000, debt: 0 }
    ]
  },
  {
    id: "icici",
    name: "ICICI Bank",
    symbol: "ICICIBANK",
    sector: "Banking",
    description: "Retail and corporate banking giant with a high focus on digital transformation and asset quality.",
    financials: [
      { year: 2021, revenue: 112428, netProfit: 16193, assets: 1230000, equity: 150000, liabilities: 1080000, cashFlow: 30000, debt: 1000000 },
      { year: 2022, revenue: 121066, netProfit: 23339, assets: 1410000, equity: 175000, liabilities: 1235000, cashFlow: 35000, debt: 1100000 },
      { year: 2023, revenue: 145000, netProfit: 31896, assets: 1600000, equity: 210000, liabilities: 1390000, cashFlow: 42000, debt: 1200000 }
    ]
  },
  {
    id: "hul",
    name: "Hindustan Unilever",
    symbol: "HINDUNILVR",
    sector: "FMCG",
    description: "India's largest consumer goods company with a presence in home care, beauty, and food products.",
    financials: [
      { year: 2021, revenue: 45996, netProfit: 7954, assets: 68000, equity: 47000, liabilities: 21000, cashFlow: 9000, debt: 0 },
      { year: 2022, revenue: 51193, netProfit: 8818, assets: 72000, equity: 49000, liabilities: 23000, cashFlow: 10000, debt: 0 },
      { year: 2023, revenue: 59144, netProfit: 9962, assets: 78000, equity: 53000, liabilities: 25000, cashFlow: 11000, debt: 0 }
    ]
  },
  {
    id: "itc",
    name: "ITC Limited",
    symbol: "ITC",
    sector: "FMCG",
    description: "Multibusiness conglomerate with leadership in cigarettes, hotels, paperboards, and agribusiness.",
    financials: [
      { year: 2021, revenue: 48525, netProfit: 13032, assets: 75000, equity: 62000, liabilities: 13000, cashFlow: 14000, debt: 0 },
      { year: 2022, revenue: 59101, netProfit: 15058, assets: 82000, equity: 68000, liabilities: 14000, cashFlow: 16000, debt: 0 },
      { year: 2023, revenue: 70251, netProfit: 18753, assets: 90000, equity: 75000, liabilities: 15000, cashFlow: 19000, debt: 0 }
    ]
  },
  {
    id: "sbi",
    name: "State Bank of India",
    symbol: "SBIN",
    sector: "Banking",
    description: "Public sector banking and financial services statutory body headquartered in Mumbai.",
    financials: [
      { year: 2021, revenue: 308647, netProfit: 20410, assets: 4534000, equity: 260000, liabilities: 4274000, cashFlow: 150000, debt: 4000000 },
      { year: 2022, revenue: 326701, netProfit: 31675, assets: 4987000, equity: 285000, liabilities: 4702000, cashFlow: 165000, debt: 4400000 },
      { year: 2023, revenue: 382414, netProfit: 50232, assets: 5516000, equity: 335000, liabilities: 5181000, cashFlow: 180000, debt: 4800000 }
    ]
  },
  {
    id: "bharti",
    name: "Bharti Airtel",
    symbol: "BHARTIARTL",
    sector: "Telecommunication",
    description: "Global telecommunications services company based in New Delhi.",
    financials: [
      { year: 2021, revenue: 100616, netProfit: -15084, assets: 330000, equity: 60000, liabilities: 270000, cashFlow: 35000, debt: 150000 },
      { year: 2022, revenue: 116547, netProfit: 4255, assets: 345000, equity: 66000, liabilities: 279000, cashFlow: 45000, debt: 160000 },
      { year: 2023, revenue: 139145, netProfit: 8346, assets: 370000, equity: 75000, liabilities: 295000, cashFlow: 55000, debt: 175000 }
    ]
  },
  {
    id: "lt",
    name: "Larsen & Toubro",
    symbol: "LT",
    sector: "Engineering",
    description: "Indian multinational engaged in technology, engineering, construction, and manufacturing.",
    financials: [
      { year: 2021, revenue: 135979, netProfit: 11583, assets: 300000, equity: 75000, liabilities: 225000, cashFlow: 22000, debt: 125000 },
      { year: 2022, revenue: 156521, netProfit: 8669, assets: 315000, equity: 82000, liabilities: 233000, cashFlow: 20000, debt: 130000 },
      { year: 2023, revenue: 183341, netProfit: 10471, assets: 340000, equity: 90000, liabilities: 250000, cashFlow: 25000, debt: 140000 }
    ]
  },
  {
    id: "kotak",
    name: "Kotak Mahindra Bank",
    symbol: "KOTAKBANK",
    sector: "Banking",
    description: "Private sector bank offering a wide range of banking services to retail and corporate customers.",
    financials: [
      { year: 2021, revenue: 32819, netProfit: 6965, assets: 380000, equity: 63000, liabilities: 317000, cashFlow: 10000, debt: 300000 },
      { year: 2022, revenue: 33393, netProfit: 8573, assets: 420000, equity: 73000, liabilities: 347000, cashFlow: 12000, debt: 330000 },
      { year: 2023, revenue: 41334, netProfit: 10939, assets: 480000, equity: 85000, liabilities: 395000, cashFlow: 15000, debt: 380000 }
    ]
  },
  {
    id: "axis",
    name: "Axis Bank",
    symbol: "AXISBANK",
    sector: "Banking",
    description: "The third-largest of India's private sector banks offering a comprehensive suite of financial products.",
    financials: [
      { year: 2021, revenue: 63346, netProfit: 6588, assets: 990000, equity: 100000, liabilities: 890000, cashFlow: 18000, debt: 850000 },
      { year: 2022, revenue: 67377, netProfit: 13025, assets: 1100000, equity: 115000, liabilities: 985000, cashFlow: 25000, debt: 950000 },
      { year: 2023, revenue: 85164, netProfit: 9580, assets: 1300000, equity: 125000, liabilities: 1175000, cashFlow: 22000, debt: 1100000 }
    ]
  },
  {
    id: "asianpaints",
    name: "Asian Paints",
    symbol: "ASIANPAINT",
    sector: "Consumer Goods",
    description: "Multinational paint company with major operations in 15 countries.",
    financials: [
      { year: 2021, revenue: 21712, netProfit: 3139, assets: 20000, equity: 13000, liabilities: 7000, cashFlow: 3500, debt: 300 },
      { year: 2022, revenue: 29101, netProfit: 3085, assets: 24000, equity: 14000, liabilities: 10000, cashFlow: 3200, debt: 500 },
      { year: 2023, revenue: 34489, netProfit: 4106, assets: 28000, equity: 16000, liabilities: 12000, cashFlow: 4500, debt: 600 }
    ]
  },
  {
    id: "titan",
    name: "Titan Company",
    symbol: "TITAN",
    sector: "Consumer Goods",
    description: "India's leading lifestyle company with leadership positions in the jewellery, watches, and eyewear categories.",
    financials: [
      { year: 2021, revenue: 21644, netProfit: 973, assets: 15000, equity: 7500, liabilities: 7500, cashFlow: 1500, debt: 4500 },
      { year: 2022, revenue: 28799, netProfit: 2180, assets: 18000, equity: 9000, liabilities: 9000, cashFlow: 2500, debt: 5000 },
      { year: 2023, revenue: 40575, netProfit: 3250, assets: 25000, equity: 12000, liabilities: 13000, cashFlow: 3500, debt: 7000 }
    ]
  },
  {
    id: "bajajfin",
    name: "Bajaj Finance",
    symbol: "BAJFINANCE",
    sector: "Financial Services",
    description: "A non-banking financial company focused on lending and asset management.",
    financials: [
      { year: 2021, revenue: 26683, netProfit: 4420, assets: 164000, equity: 37000, liabilities: 127000, cashFlow: 8000, debt: 120000 },
      { year: 2022, revenue: 31640, netProfit: 7028, assets: 197000, equity: 44000, liabilities: 153000, cashFlow: 10000, debt: 145000 },
      { year: 2023, revenue: 41400, netProfit: 11508, assets: 247000, equity: 54000, liabilities: 193000, cashFlow: 15000, debt: 180000 }
    ]
  },
  {
    id: "maruti",
    name: "Maruti Suzuki",
    symbol: "MARUTI",
    sector: "Automobile",
    description: "India's largest automobile manufacturer with a dominant market share in passenger vehicles.",
    financials: [
      { year: 2021, revenue: 70332, netProfit: 4230, assets: 75000, equity: 51000, liabilities: 24000, cashFlow: 6000, debt: 500 },
      { year: 2022, revenue: 88295, netProfit: 3766, assets: 82000, equity: 54000, liabilities: 28000, cashFlow: 5500, debt: 450 },
      { year: 2023, revenue: 117523, netProfit: 8049, assets: 95000, equity: 62000, liabilities: 33000, cashFlow: 9000, debt: 400 }
    ]
  },
  {
    id: "sunpharma",
    name: "Sun Pharmaceutical",
    symbol: "SUNPHARMA",
    sector: "Healthcare",
    description: "Fourth largest specialty generic pharmaceutical company in the world.",
    financials: [
      { year: 2021, revenue: 33498, netProfit: 2903, assets: 63000, equity: 46000, liabilities: 17000, cashFlow: 7000, debt: 3500 },
      { year: 2022, revenue: 38641, netProfit: 3272, assets: 70000, equity: 48000, liabilities: 22000, cashFlow: 7500, debt: 3000 },
      { year: 2023, revenue: 43278, netProfit: 8473, assets: 78000, equity: 55000, liabilities: 23000, cashFlow: 9500, debt: 2500 }
    ]
  },
  {
    id: "ultratech",
    name: "UltraTech Cement",
    symbol: "ULTRACEMCO",
    sector: "Construction",
    description: "The largest manufacturer of grey cement, ready mix concrete, and white cement in India.",
    financials: [
      { year: 2021, revenue: 44725, netProfit: 5463, assets: 75000, equity: 44000, liabilities: 31000, cashFlow: 10000, debt: 20000 },
      { year: 2022, revenue: 52598, netProfit: 7334, assets: 85000, equity: 50000, liabilities: 35000, cashFlow: 12000, debt: 18000 },
      { year: 2023, revenue: 63239, netProfit: 5064, assets: 95000, equity: 54000, liabilities: 41000, cashFlow: 11000, debt: 15000 }
    ]
  },
  {
    id: "tatamotors",
    name: "Tata Motors",
    symbol: "TATAMOTORS",
    sector: "Automobile",
    description: "Global automobile manufacturer of cars, utility vehicles, buses, trucks, and defence vehicles.",
    financials: [
      { year: 2021, revenue: 249794, netProfit: -13451, assets: 340000, equity: 18000, liabilities: 322000, cashFlow: 25000, debt: 135000 },
      { year: 2022, revenue: 278454, netProfit: -11441, assets: 330000, equity: 20000, liabilities: 310000, cashFlow: 28000, debt: 145000 },
      { year: 2023, revenue: 345967, netProfit: 2414, assets: 360000, equity: 45000, liabilities: 315000, cashFlow: 35000, debt: 125000 }
    ]
  },
  {
    id: "hdfclife",
    name: "HDFC Life",
    symbol: "HDFCLIFE",
    sector: "Financial Services",
    description: "Leading long-term life insurance solutions provider partnership between HDFC and abrdn.",
    financials: [
      { year: 2021, revenue: 38592, netProfit: 1360, assets: 180000, equity: 8600, liabilities: 171400, cashFlow: 2000, debt: 600 },
      { year: 2022, revenue: 65963, netProfit: 1207, assets: 210000, equity: 15400, liabilities: 194600, cashFlow: 2500, debt: 600 },
      { year: 2023, revenue: 70486, netProfit: 1360, assets: 240000, equity: 13000, liabilities: 227000, cashFlow: 3000, debt: 600 }
    ]
  },
  {
    id: "wipro",
    name: "Wipro Limited",
    symbol: "WIPRO",
    sector: "IT Services",
    description: "A leading global information technology, consulting and business process services company.",
    financials: [
      { year: 2021, revenue: 61943, netProfit: 10796, assets: 78000, equity: 55000, liabilities: 23000, cashFlow: 12000, debt: 8000 },
      { year: 2022, revenue: 79093, netProfit: 12229, assets: 95000, equity: 65000, liabilities: 30000, cashFlow: 15000, debt: 12000 },
      { year: 2023, revenue: 90487, netProfit: 11350, assets: 105000, equity: 75000, liabilities: 30000, cashFlow: 16000, debt: 15000 }
    ]
  },
  {
    id: "jswsteel",
    name: "JSW Steel",
    symbol: "JSWSTEEL",
    sector: "Metals",
    description: "The flagship business of JSW Group, a leading integrated steel manufacturer.",
    financials: [
      { year: 2021, revenue: 79839, netProfit: 7873, assets: 135000, equity: 46000, liabilities: 89000, cashFlow: 12000, debt: 52000 },
      { year: 2022, revenue: 146371, netProfit: 20938, assets: 185000, equity: 68000, liabilities: 117000, cashFlow: 25000, debt: 65000 },
      { year: 2023, revenue: 165926, netProfit: 4139, assets: 200000, equity: 70000, liabilities: 130000, cashFlow: 20000, debt: 75000 }
    ]
  },
  {
    id: "adani",
    name: "Adani Enterprises",
    symbol: "ADANIENT",
    sector: "Metals",
    description: "Flagship company of the Adani Group with businesses in natural resources, logistics, and energy.",
    financials: [
      { year: 2021, revenue: 39537, netProfit: 924, assets: 95000, equity: 18000, liabilities: 77000, cashFlow: 3000, debt: 45000 },
      { year: 2022, revenue: 70432, netProfit: 777, assets: 135000, equity: 26000, liabilities: 109000, cashFlow: 5000, debt: 65000 },
      { year: 2023, revenue: 136977, netProfit: 2473, assets: 190000, equity: 38000, liabilities: 152000, cashFlow: 10000, debt: 95000 }
    ]
  },
  {
    id: "adaniports",
    name: "Adani Ports",
    symbol: "ADANIPORTS",
    sector: "Logistics",
    description: "The largest commercial ports operator in India.",
    financials: [
      { year: 2021, revenue: 12550, netProfit: 4994, assets: 65000, equity: 30000, liabilities: 35000, cashFlow: 6500, debt: 34000 },
      { year: 2022, revenue: 15934, netProfit: 4886, assets: 78000, equity: 35000, liabilities: 43000, cashFlow: 7000, debt: 42000 },
      { year: 2023, revenue: 20851, netProfit: 5310, assets: 95000, equity: 45000, liabilities: 50000, cashFlow: 9000, debt: 48000 }
    ]
  },
  {
    id: "powergrid",
    name: "Power Grid",
    symbol: "POWERGRID",
    sector: "Utilities",
    description: "The central transmission utility of India.",
    financials: [
      { year: 2021, revenue: 37665, netProfit: 12036, assets: 250000, equity: 70000, liabilities: 180000, cashFlow: 25000, debt: 150000 },
      { year: 2022, revenue: 39933, netProfit: 16824, assets: 260000, equity: 78000, liabilities: 182000, cashFlow: 28000, debt: 152000 },
      { year: 2023, revenue: 45581, netProfit: 15417, assets: 275000, equity: 85000, liabilities: 190000, cashFlow: 30000, debt: 158000 }
    ]
  },
  {
    id: "ntpc",
    name: "NTPC Limited",
    symbol: "NTPC",
    sector: "Utilities",
    description: "India's largest power utility, with presence in the entire value chain of power generation.",
    financials: [
      { year: 2021, revenue: 99206, netProfit: 13769, assets: 360000, equity: 120000, liabilities: 240000, cashFlow: 35000, debt: 200000 },
      { year: 2022, revenue: 116137, netProfit: 16111, assets: 385000, equity: 135000, liabilities: 250000, cashFlow: 38000, debt: 215000 },
      { year: 2023, revenue: 163769, netProfit: 17196, assets: 420000, equity: 145000, liabilities: 275000, cashFlow: 45000, debt: 230000 }
    ]
  },
  {
    id: "coalindia",
    name: "Coal India",
    symbol: "COALINDIA",
    sector: "Metals",
    description: "State-owned coal mining and refinery corporation.",
    financials: [
      { year: 2021, revenue: 90026, netProfit: 12702, assets: 125000, equity: 35000, liabilities: 90000, cashFlow: 15000, debt: 5000 },
      { year: 2022, revenue: 109713, netProfit: 17378, assets: 145000, equity: 42000, liabilities: 103000, cashFlow: 22000, debt: 4500 },
      { year: 2023, revenue: 138251, netProfit: 28124, assets: 170000, equity: 58000, liabilities: 112000, cashFlow: 35000, debt: 4000 }
    ]
  },
  {
    id: "ongc",
    name: "ONGC",
    symbol: "ONGC",
    sector: "Energy",
    description: "The largest crude oil and natural gas company in India.",
    financials: [
      { year: 2021, revenue: 360572, netProfit: 21360, assets: 550000, equity: 220000, liabilities: 330000, cashFlow: 65000, debt: 110000 },
      { year: 2022, revenue: 531761, netProfit: 40305, assets: 600000, equity: 255000, liabilities: 345000, cashFlow: 90000, debt: 115000 },
      { year: 2023, revenue: 684828, netProfit: 35041, assets: 650000, equity: 285000, liabilities: 365000, cashFlow: 85000, debt: 125000 }
    ]
  },
  {
    id: "mm",
    name: "Mahindra & Mahindra",
    symbol: "M&M",
    sector: "Automobile",
    description: "Multinational automotive manufacturing corporation headquartered in Mumbai.",
    financials: [
      { year: 2021, revenue: 44574, netProfit: 1985, assets: 120000, equity: 35000, liabilities: 85000, cashFlow: 8000, debt: 45000 },
      { year: 2022, revenue: 57446, netProfit: 4935, assets: 140000, equity: 42000, liabilities: 98000, cashFlow: 10000, debt: 48000 },
      { year: 2023, revenue: 84960, netProfit: 6548, assets: 175000, equity: 52000, liabilities: 123000, cashFlow: 14000, debt: 55000 }
    ]
  },
  {
    id: "hindalco",
    name: "Hindalco",
    symbol: "HINDALCO",
    sector: "Metals",
    description: "One of the world's largest aluminium rolling companies and the primary producer of copper.",
    financials: [
      { year: 2021, revenue: 131985, netProfit: 3483, assets: 185000, equity: 65000, liabilities: 120000, cashFlow: 15000, debt: 75000 },
      { year: 2022, revenue: 195059, netProfit: 13730, assets: 215000, equity: 78000, liabilities: 137000, cashFlow: 25000, debt: 82000 },
      { year: 2023, revenue: 223202, netProfit: 10097, assets: 235000, equity: 92000, liabilities: 143000, cashFlow: 22000, debt: 78000 }
    ]
  }
];
