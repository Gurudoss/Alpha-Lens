import type { CompanyAnalysisResponse } from './api';

export interface Source {
  name: string;
  date: string;
  url: string;
}

export interface Metric {
  label: string;
  value: string;
  explain?: string;
}

export interface NewsItem {
  headline: string;
  source: string;
  date: string;
  summary: string;
  category: 'earnings' | 'product' | 'regulatory' | 'announcement';
}

export interface ResearchReport {
  companyName: string;
  ticker: string;
  completedDate: string;
  company: {
    description: string;
    industry: string;
    products: string[];
    competitors: string[];
    keyInfo: string[];
  };
  financials: {
    headline: Metric[];
    details: Metric[];
  };
  news: NewsItem[];
  summary: {
    strengths: string[];
    financialObservations: string[];
    recentDevelopments: string[];
    risks: string[];
    furtherResearch: string[];
  };
  sources: Source[];
}

const companyProfiles: Record<string, Partial<ResearchReport>> = {
  Apple: {
    ticker: 'AAPL',
    company: {
      description:
        'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories. It also sells a range of related services including advertising, cloud services, digital content, and payment offerings.',
      industry: 'Consumer Electronics / Technology',
      products: ['iPhone', 'Mac', 'iPad', 'Apple Watch', 'Apple Services', 'App Store'],
      competitors: ['Samsung', 'Google', 'Microsoft', 'Amazon', 'Meta'],
      keyInfo: [
        'Founded in 1976, headquartered in Cupertino, California',
        'Operates in over 100 countries with ~164,000 employees',
        'Known for integrated hardware-software ecosystem and strong brand loyalty',
        'Increasingly focused on services revenue growth',
      ],
    },
    financials: {
      headline: [
        { label: 'Revenue', value: '$394B' },
        { label: 'Net Income', value: '$93B' },
        { label: 'Operating Margin', value: '31%' },
        { label: 'Free Cash Flow', value: '$108B' },
      ],
      details: [
        { label: 'Debt', value: '$106B' },
        { label: 'ROE', value: '28.4%', explain: 'Return on Equity (ROE) measures how effectively a company generates profit from shareholders\u2019 equity.' },
        { label: 'P/E Ratio', value: '34.2x', explain: 'Price-to-Earnings (P/E) ratio compares a company\u2019s share price to its earnings per share, indicating how much investors pay per dollar of earnings.' },
        { label: 'Gross Margin', value: '46.2%', explain: 'Gross Margin shows the percentage of revenue retained after deducting the cost of goods sold.' },
        { label: 'Dividend Yield', value: '0.5%' },
        { label: 'Cash & Equivalents', value: '$162B' },
      ],
    },
    news: [
      { headline: 'Quarterly results released', source: 'Apple Investor Relations', date: 'Aug 1, 2026', summary: 'Apple reported quarterly revenue of $85.8B, up 5% year-over-year, driven by strong iPhone and Services growth.', category: 'earnings' },
      { headline: 'New product announcement', source: 'TechCrunch', date: 'Jul 22, 2026', summary: 'Apple unveiled its next-generation mixed-reality headset with improved battery life and a lower entry price.', category: 'product' },
      { headline: 'Regulatory development', source: 'Reuters', date: 'Jul 10, 2026', summary: 'EU regulators opened a new inquiry into App Store payment practices under the Digital Markets Act.', category: 'regulatory' },
    ],
    summary: {
      strengths: [
        'Highly profitable with industry-leading operating margins and robust free cash flow generation',
        'Powerful ecosystem lock-in across hardware, software, and services',
        'Massive cash reserves providing strategic flexibility',
      ],
      financialObservations: [
        'Services revenue continues to grow as a higher-margin complement to hardware',
        'Operating margin has remained stable around 30\u201331% over recent quarters',
        'Share buybacks have meaningfully reduced share count over the past five years',
      ],
      recentDevelopments: [
        'Quarterly earnings exceeded consensus revenue estimates',
        'New product category launched in mixed reality',
        'Ongoing regulatory scrutiny in the European Union',
      ],
      risks: [
        'Heavy dependence on iPhone revenue for a significant portion of total sales',
        'Regulatory pressure on App Store economics could impact services margins',
        'Geopolitical tensions affecting supply chains and China market access',
      ],
      furtherResearch: [
        'Review segment-level revenue trends for iPhone vs. Services vs. Wearables',
        'Assess impact of EU Digital Markets Act on App Store revenue',
        'Compare valuation multiples against historical ranges and peers',
      ],
    },
    sources: [
      { name: 'Apple Inc. Annual Report (10-K)', date: 'Nov 2025', url: 'https://www.apple.com/investor' },
      { name: 'Apple Q3 2026 Earnings Release', date: 'Aug 2026', url: 'https://www.apple.com/newsroom' },
      { name: 'Reuters Markets', date: 'Jul 2026', url: 'https://www.reuters.com' },
      { name: 'TechCrunch', date: 'Jul 2026', url: 'https://techcrunch.com' },
    ],
  },
  NVIDIA: {
    ticker: 'NVDA',
    company: {
      description:
        'NVIDIA Corporation designs and sells accelerated computing platforms, including GPUs for gaming, data centers, automotive, and professional visualization. It is a dominant supplier of AI training and inference hardware.',
      industry: 'Semiconductors / Accelerated Computing',
      products: ['GeForce GPUs', 'Data Center GPUs (Hopper, Blackwell)', 'CUDA Software Stack', 'Networking (Mellanox)', 'Automotive Platforms'],
      competitors: ['AMD', 'Intel', 'Google (TPUs)', 'Broadcom', 'Cerebras'],
      keyInfo: [
        'Founded in 1993, headquartered in Santa Clara, California',
        'Pioneered GPU computing and the CUDA parallel computing platform',
        'Dominant supplier of AI training accelerators for hyperscale data centers',
        'Expanding into networking and software-defined infrastructure',
      ],
    },
    financials: {
      headline: [
        { label: 'Revenue', value: '$126B' },
        { label: 'Net Income', value: '$72B' },
        { label: 'Operating Margin', value: '62%' },
        { label: 'Free Cash Flow', value: '$56B' },
      ],
      details: [
        { label: 'Debt', value: '$9.5B' },
        { label: 'ROE', value: '91%', explain: 'Return on Equity (ROE) measures how effectively a company generates profit from shareholders\u2019 equity.' },
        { label: 'P/E Ratio', value: '68x', explain: 'Price-to-Earnings (P/E) ratio compares a company\u2019s share price to its earnings per share, indicating how much investors pay per dollar of earnings.' },
        { label: 'Gross Margin', value: '75.1%', explain: 'Gross Margin shows the percentage of revenue retained after deducting the cost of goods sold.' },
        { label: 'R&D Spending', value: '$8.7B' },
        { label: 'Cash & Equivalents', value: '$38B' },
      ],
    },
    news: [
      { headline: 'Quarterly results released', source: 'NVIDIA Investor Relations', date: 'Aug 7, 2026', summary: 'NVIDIA reported record quarterly revenue of $38.5B, with Data Center revenue up 154% year-over-year.', category: 'earnings' },
      { headline: 'New regulatory development', source: 'Bloomberg', date: 'Jul 30, 2026', summary: 'U.S. export controls on advanced AI chips were updated, affecting certain international sales channels.', category: 'regulatory' },
      { headline: 'New product announcement', source: 'The Verge', date: 'Jul 15, 2026', summary: 'NVIDIA announced the next-generation Blackwell Ultra platform with significant performance gains for AI inference.', category: 'product' },
    ],
    summary: {
      strengths: [
        'Dominant market position in AI training and inference accelerators',
        'Exceptional gross margins reflecting strong pricing power and software moat',
        'CUDA software ecosystem creates high switching costs for customers',
      ],
      financialObservations: [
        'Revenue growth has been extraordinary, driven by hyperscaler AI infrastructure spending',
        'Operating margins expanded significantly as data center mix shifted',
        'R&D investment continues to scale with revenue, reinforcing the product roadmap',
      ],
      recentDevelopments: [
        'Record quarterly earnings driven by data center demand',
        'Export control updates create uncertainty for certain international markets',
        'New Blackwell Ultra platform announced for AI inference workloads',
      ],
      risks: [
        'High valuation multiples price in continued hyper-growth',
        'Concentration risk: a small number of hyperscale customers represent significant revenue',
        'Geopolitical export controls could limit addressable market',
      ],
      furtherResearch: [
        'Analyze customer concentration and hyperscaler capital expenditure trends',
        'Assess competitive threat from custom silicon (Google TPUs, Amazon Trainium)',
        'Review historical valuation multiples relative to growth rates',
      ],
    },
    sources: [
      { name: 'NVIDIA Corporation Annual Report (10-K)', date: 'Feb 2026', url: 'https://investor.nvidia.com' },
      { name: 'NVIDIA Q2 2026 Earnings Release', date: 'Aug 2026', url: 'https://investor.nvidia.com' },
      { name: 'Bloomberg Markets', date: 'Jul 2026', url: 'https://www.bloomberg.com' },
      { name: 'The Verge', date: 'Jul 2026', url: 'https://www.theverge.com' },
    ],
  },
  Tesla: {
    ticker: 'TSLA',
    company: {
      description:
        'Tesla, Inc. designs, develops, manufactures, and sells electric vehicles, energy generation and storage systems. It also produces solar panels and operates a network of charging stations.',
      industry: 'Automotive / Clean Energy',
      products: ['Model 3', 'Model Y', 'Model S', 'Model X', 'Cybertruck', 'Powerwall', 'Megapack', 'Solar Roof'],
      competitors: ['BYD', 'Rivian', 'Ford', 'Volkswagen', 'Lucid Motors'],
      keyInfo: [
        'Founded in 2003, headquartered in Austin, Texas',
        'Pioneered mass-market electric vehicles and vertical integration',
        'Operates gigafactories across multiple continents',
        'Significant and growing energy storage business',
      ],
    },
    financials: {
      headline: [
        { label: 'Revenue', value: '$97.7B' },
        { label: 'Net Income', value: '$7.1B' },
        { label: 'Operating Margin', value: '7.6%' },
        { label: 'Free Cash Flow', value: '$3.6B' },
      ],
      details: [
        { label: 'Debt', value: '$12B' },
        { label: 'ROE', value: '20.1%', explain: 'Return on Equity (ROE) measures how effectively a company generates profit from shareholders\u2019 equity.' },
        { label: 'P/E Ratio', value: '62x', explain: 'Price-to-Earnings (P/E) ratio compares a company\u2019s share price to its earnings per share, indicating how much investors pay per dollar of earnings.' },
        { label: 'Gross Margin', value: '17.9%', explain: 'Gross Margin shows the percentage of revenue retained after deducting the cost of goods sold.' },
        { label: 'R&D Spending', value: '$4.5B' },
        { label: 'Cash & Equivalents', value: '$30.7B' },
      ],
    },
    news: [
      { headline: 'New company announcement', source: 'Electrek', date: 'Aug 5, 2026', summary: 'Tesla confirmed a new gigafactory site in Southeast Asia, targeting production by 2028.', category: 'announcement' },
      { headline: 'Quarterly results released', source: 'Tesla Investor Relations', date: 'Jul 24, 2026', summary: 'Tesla reported quarterly revenue below consensus, with automotive margins compressed by pricing actions.', category: 'earnings' },
      { headline: 'New product announcement', source: 'Ars Technica', date: 'Jul 12, 2026', summary: 'Tesla rolled out an updated Full Self-Driving software version to a broader set of customers.', category: 'product' },
    ],
    summary: {
      strengths: [
        'Strong brand and market leadership in electric vehicles',
        'Vertically integrated manufacturing reducing supply chain dependencies',
        'Growing energy storage business with improving margins',
      ],
      financialObservations: [
        'Automotive gross margins have compressed due to competitive pricing',
        'Energy storage deployments are growing as a share of revenue',
        'Operating margin remains below historical highs amid pricing pressure',
      ],
      recentDevelopments: [
        'New gigafactory announced for Southeast Asia',
        'Quarterly earnings missed consensus revenue estimates',
        'Full Self-Driving software expanded to more customers',
      ],
      risks: [
        'Intensifying EV competition from BYD and legacy automakers',
        'Regulatory uncertainty around autonomous driving features',
        'Margin pressure from continued price reductions',
      ],
      furtherResearch: [
        'Track vehicle delivery volumes and average selling prices by region',
        'Assess energy storage revenue growth and contribution to overall margin',
        'Monitor regulatory developments for autonomous driving',
      ],
    },
    sources: [
      { name: 'Tesla, Inc. Annual Report (10-K)', date: 'Jan 2026', url: 'https://ir.tesla.com' },
      { name: 'Tesla Q2 2026 Earnings Release', date: 'Jul 2026', url: 'https://ir.tesla.com' },
      { name: 'Electrek', date: 'Aug 2026', url: 'https://electrek.co' },
      { name: 'Ars Technica', date: 'Jul 2026', url: 'https://arstechnica.com' },
    ],
  },
  Microsoft: {
    ticker: 'MSFT',
    company: {
      description:
        'Microsoft Corporation develops, licenses, and supports software, services, devices, and solutions worldwide. Its segments include Productivity and Business Processes, Intelligent Cloud, and More Personal Computing.',
      industry: 'Software / Cloud Computing',
      products: ['Azure', 'Microsoft 365', 'Windows', 'Xbox', 'LinkedIn', 'Dynamics 365', 'GitHub', 'Copilot'],
      competitors: ['Amazon (AWS)', 'Google', 'Oracle', 'Salesforce', 'IBM'],
      keyInfo: [
        'Founded in 1975, headquartered in Redmond, Washington',
        'Second-largest cloud infrastructure provider globally via Azure',
        'Deeply embedded in enterprise IT through Office, Windows, and LinkedIn',
        'Major investor in AI, integrating Copilot across its product suite',
      ],
    },
    financials: {
      headline: [
        { label: 'Revenue', value: '$245B' },
        { label: 'Net Income', value: '$88B' },
        { label: 'Operating Margin', value: '44%' },
        { label: 'Free Cash Flow', value: '$74B' },
      ],
      details: [
        { label: 'Debt', value: '$67B' },
        { label: 'ROE', value: '39.6%', explain: 'Return on Equity (ROE) measures how effectively a company generates profit from shareholders\u2019 equity.' },
        { label: 'P/E Ratio', value: '36x', explain: 'Price-to-Earnings (P/E) ratio compares a company\u2019s share price to its earnings per share, indicating how much investors pay per dollar of earnings.' },
        { label: 'Gross Margin', value: '69.8%', explain: 'Gross Margin shows the percentage of revenue retained after deducting the cost of goods sold.' },
        { label: 'Dividend Yield', value: '0.7%' },
        { label: 'Cash & Equivalents', value: '$78B' },
      ],
    },
    news: [
      { headline: 'Quarterly results released', source: 'Microsoft Investor Relations', date: 'Jul 30, 2026', summary: 'Microsoft reported quarterly revenue of $64.7B, with Azure growth accelerating to 31% year-over-year.', category: 'earnings' },
      { headline: 'New product announcement', source: 'The Verge', date: 'Jul 18, 2026', summary: 'Microsoft expanded Copilot availability across all M365 enterprise tiers with new agent capabilities.', category: 'product' },
      { headline: 'New regulatory development', source: 'Financial Times', date: 'Jul 5, 2026', summary: 'The FTC reopened scrutiny of cloud provider market concentration and data portability practices.', category: 'regulatory' },
    ],
    summary: {
      strengths: [
        'Diversified revenue across cloud, productivity, and gaming',
        'Azure is a strong #2 in cloud infrastructure with accelerating growth',
        'Deep enterprise relationships and switching costs across the M365 suite',
      ],
      financialObservations: [
        'Azure growth has re-accelerated, driven by AI workload demand',
        'Operating margins remain best-in-class for large-cap software',
        'AI capital expenditure is rising but offset by strong free cash flow',
      ],
      recentDevelopments: [
        'Quarterly earnings beat with Azure growth acceleration',
        'Copilot expanded across enterprise product tiers',
        'Renewed regulatory focus on cloud market concentration',
      ],
      risks: [
        'AI infrastructure capex could pressure margins if revenue growth slows',
        'Competition from AWS and Google Cloud in infrastructure',
        'Regulatory scrutiny on cloud market practices',
      ],
      furtherResearch: [
        'Track Azure growth rate relative to AWS and Google Cloud',
        'Assess Copilot adoption and contribution to M365 revenue per user',
        'Monitor capital expenditure trends and return on invested capital',
      ],
    },
    sources: [
      { name: 'Microsoft Corporation Annual Report (10-K)', date: 'Jul 2026', url: 'https://www.microsoft.com/investor' },
      { name: 'Microsoft Q4 2026 Earnings Release', date: 'Jul 2026', url: 'https://www.microsoft.com/investor' },
      { name: 'Financial Times', date: 'Jul 2026', url: 'https://www.ft.com' },
      { name: 'The Verge', date: 'Jul 2026', url: 'https://www.theverge.com' },
    ],
  },
  Amazon: {
    ticker: 'AMZN',
    company: {
      description:
        'Amazon.com, Inc. engages in the retail sale of goods and services, and operates AWS cloud computing. Its segments include North America, International, and AWS.',
      industry: 'E-Commerce / Cloud Computing',
      products: ['Amazon.com', 'AWS', 'Prime', 'Marketplace', 'Alexa', 'Amazon Logistics', 'Whole Foods'],
      competitors: ['Microsoft (Azure)', 'Google (Cloud)', 'Walmart', 'Alibaba', 'Shopify'],
      keyInfo: [
        'Founded in 1994, headquartered in Seattle, Washington',
        'Largest e-commerce platform and largest cloud infrastructure provider globally',
        'Prime membership creates a powerful recurring-revenue flywheel',
        'Expanding advertising business is a growing margin contributor',
      ],
    },
    financials: {
      headline: [
        { label: 'Revenue', value: '$638B' },
        { label: 'Net Income', value: '$37.7B' },
        { label: 'Operating Margin', value: '11.5%' },
        { label: 'Free Cash Flow', value: '$35.3B' },
      ],
      details: [
        { label: 'Debt', value: '$136B' },
        { label: 'ROE', value: '22.6%', explain: 'Return on Equity (ROE) measures how effectively a company generates profit from shareholders\u2019 equity.' },
        { label: 'P/E Ratio', value: '45x', explain: 'Price-to-Earnings (P/E) ratio compares a company\u2019s share price to its earnings per share, indicating how much investors pay per dollar of earnings.' },
        { label: 'Gross Margin', value: '49.3%', explain: 'Gross Margin shows the percentage of revenue retained after deducting the cost of goods sold.' },
        { label: 'R&D Spending', value: '$86B' },
        { label: 'Cash & Equivalents', value: '$88B' },
      ],
    },
    news: [
      { headline: 'Quarterly results released', source: 'Amazon Investor Relations', date: 'Aug 1, 2026', summary: 'Amazon reported quarterly revenue of $148B, with AWS operating income up 19% year-over-year.', category: 'earnings' },
      { headline: 'New company announcement', source: 'CNBC', date: 'Jul 20, 2026', summary: 'Amazon announced expanded same-day delivery coverage to 40 new metropolitan areas.', category: 'announcement' },
      { headline: 'New regulatory development', source: 'Wall Street Journal', date: 'Jul 8, 2026', summary: 'European Commission advanced a new probe into Amazon Marketplace self-preferencing practices.', category: 'regulatory' },
    ],
    summary: {
      strengths: [
        'Dominant position in both e-commerce and cloud infrastructure',
        'AWS is the largest and most profitable cloud platform globally',
        'Diversified revenue with growing high-margin advertising business',
      ],
      financialObservations: [
        'AWS operating income growth reflects improving cloud profitability',
        'Advertising revenue is an increasingly meaningful margin contributor',
        'Overall operating margin is expanding as the mix shifts toward higher-margin segments',
      ],
      recentDevelopments: [
        'Quarterly earnings beat driven by AWS profitability',
        'Same-day delivery expanded to new metropolitan markets',
        'EU regulatory probe into marketplace practices advanced',
      ],
      risks: [
        'Regulatory scrutiny on marketplace and logistics practices',
        'Intense competition in cloud from Microsoft and Google',
        'Thin retail margins in the international segment',
      ],
      furtherResearch: [
        'Track AWS growth rate and operating margin trends',
        'Assess advertising revenue growth and contribution to overall margin',
        'Monitor EU regulatory developments and potential remedies',
      ],
    },
    sources: [
      { name: 'Amazon.com, Inc. Annual Report (10-K)', date: 'Feb 2026', url: 'https://ir.aboutamazon.com' },
      { name: 'Amazon Q2 2026 Earnings Release', date: 'Aug 2026', url: 'https://ir.aboutamazon.com' },
      { name: 'CNBC', date: 'Jul 2026', url: 'https://www.cnbc.com' },
      { name: 'Wall Street Journal', date: 'Jul 2026', url: 'https://www.wsj.com' },
    ],
  },
  Google: {
    ticker: 'GOOGL',
    company: {
      description:
        'Alphabet Inc. is the parent company of Google. It offers products and platforms including Search, YouTube, Android, Google Cloud, and hardware. It also has Other Bets including Waymo and Verily.',
      industry: 'Internet Services / Cloud Computing',
      products: ['Google Search', 'YouTube', 'Android', 'Google Cloud', 'Google Workspace', 'Pixel', 'Waymo'],
      competitors: ['Microsoft', 'Meta', 'Amazon', 'Apple', 'OpenAI'],
      keyInfo: [
        'Founded in 1998, headquartered in Mountain View, California',
        'Dominant global search engine with leading digital advertising platform',
        'Google Cloud is the third-largest cloud infrastructure provider',
        'Other Bets include autonomous driving (Waymo) and life sciences (Verily)',
      ],
    },
    financials: {
      headline: [
        { label: 'Revenue', value: '$350B' },
        { label: 'Net Income', value: '$100B' },
        { label: 'Operating Margin', value: '32%' },
        { label: 'Free Cash Flow', value: '$73B' },
      ],
      details: [
        { label: 'Debt', value: '$28B' },
        { label: 'ROE', value: '29.8%', explain: 'Return on Equity (ROE) measures how effectively a company generates profit from shareholders\u2019 equity.' },
        { label: 'P/E Ratio', value: '25x', explain: 'Price-to-Earnings (P/E) ratio compares a company\u2019s share price to its earnings per share, indicating how much investors pay per dollar of earnings.' },
        { label: 'Gross Margin', value: '57.5%', explain: 'Gross Margin shows the percentage of revenue retained after deducting the cost of goods sold.' },
        { label: 'R&D Spending', value: '$49B' },
        { label: 'Cash & Equivalents', value: '$110B' },
      ],
    },
    news: [
      { headline: 'Quarterly results released', source: 'Alphabet Investor Relations', date: 'Jul 29, 2026', summary: 'Alphabet reported quarterly revenue of $90B, with Cloud revenue reaching $12B, up 31% year-over-year.', category: 'earnings' },
      { headline: 'New product announcement', source: 'The Information', date: 'Jul 17, 2026', summary: 'Google launched Gemini 3 with improved multimodal reasoning and enterprise availability on Vertex AI.', category: 'product' },
      { headline: 'New regulatory development', source: 'Reuters', date: 'Jul 3, 2026', summary: 'A U.S. federal court ruled that Google\u2019s search distribution agreements violated antitrust law.', category: 'regulatory' },
    ],
    summary: {
      strengths: [
        'Dominant search advertising business with strong cash generation',
        'Google Cloud achieving sustained profitability and growth',
        'Strong AI research capability and model development pipeline',
      ],
      financialObservations: [
        'Cloud revenue growth accelerating while approaching sustained profitability',
        'Operating margins stable despite significant AI investment',
        'Substantial cash reserves supporting buybacks and investment',
      ],
      recentDevelopments: [
        'Quarterly earnings beat with Cloud growth acceleration',
        'Gemini 3 model launched with enterprise availability',
        'Antitrust ruling on search distribution practices',
      ],
      risks: [
        'Antitrust remedies could affect search distribution agreements',
        'AI competition from OpenAI and Microsoft in search and cloud',
        'Regulatory pressure on advertising and app store practices',
      ],
      furtherResearch: [
        'Monitor antitrust remedy proposals and their potential impact',
        'Track Google Cloud growth and profitability relative to AWS and Azure',
        'Assess AI model competitive positioning vs. OpenAI and Anthropic',
      ],
    },
    sources: [
      { name: 'Alphabet Inc. Annual Report (10-K)', date: 'Feb 2026', url: 'https://abc.xyz/investor' },
      { name: 'Alphabet Q2 2026 Earnings Release', date: 'Jul 2026', url: 'https://abc.xyz/investor' },
      { name: 'Reuters', date: 'Jul 2026', url: 'https://www.reuters.com' },
      { name: 'The Information', date: 'Jul 2026', url: 'https://www.theinformation.com' },
    ],
  },
  Meta: {
    ticker: 'META',
    company: {
      description:
        'Meta Platforms, Inc. builds technologies that help people connect, find communities, and grow businesses. Its products include Facebook, Instagram, WhatsApp, Messenger, and Reality Labs.',
      industry: 'Social Media / Technology',
      products: ['Facebook', 'Instagram', 'WhatsApp', 'Messenger', 'Threads', 'Quest VR', 'Meta AI'],
      competitors: ['Google', 'TikTok', 'Snap', 'Apple', 'Microsoft'],
      keyInfo: [
        'Founded in 2004, headquartered in Menlo Park, California',
        'Largest social media platform by monthly active users globally',
        'Advertising is the primary revenue driver',
        'Investing heavily in AI and the metaverse via Reality Labs',
      ],
    },
    financials: {
      headline: [
        { label: 'Revenue', value: '$164B' },
        { label: 'Net Income', value: '$62B' },
        { label: 'Operating Margin', value: '35%' },
        { label: 'Free Cash Flow', value: '$52B' },
      ],
      details: [
        { label: 'Debt', value: '$18B' },
        { label: 'ROE', value: '35.2%', explain: 'Return on Equity (ROE) measures how effectively a company generates profit from shareholders\u2019 equity.' },
        { label: 'P/E Ratio', value: '27x', explain: 'Price-to-Earnings (P/E) ratio compares a company\u2019s share price to its earnings per share, indicating how much investors pay per dollar of earnings.' },
        { label: 'Gross Margin', value: '81.2%', explain: 'Gross Margin shows the percentage of revenue retained after deducting the cost of goods sold.' },
        { label: 'R&D Spending', value: '$43B' },
        { label: 'Cash & Equivalents', value: '$78B' },
      ],
    },
    news: [
      { headline: 'Quarterly results released', source: 'Meta Investor Relations', date: 'Jul 31, 2026', summary: 'Meta reported quarterly revenue of $42.3B, with ad impressions growing 10% year-over-year.', category: 'earnings' },
      { headline: 'New product announcement', source: 'TechCrunch', date: 'Jul 16, 2026', summary: 'Meta launched Meta AI in WhatsApp across 15 new countries with expanded business messaging features.', category: 'product' },
      { headline: 'New regulatory development', source: 'Financial Times', date: 'Jul 6, 2026', summary: 'EU regulators issued preliminary findings that Meta\u2019s data practices breach the Digital Services Act.', category: 'regulatory' },
    ],
    summary: {
      strengths: [
        'Massive global user base across multiple high-engagement platforms',
        'Strong advertising monetization with improving AI-driven ad targeting',
        'High gross margins and robust free cash flow generation',
      ],
      financialObservations: [
        'Ad revenue growth has re-accelerated with improved ad targeting',
        'Reality Labs losses continue but are narrowing',
        'Operating margin expanded as revenue growth outpaced expense growth',
      ],
      recentDevelopments: [
        'Quarterly earnings beat with ad impression growth',
        'Meta AI expanded to new international markets',
        'EU preliminary findings on data practices under DSA',
      ],
      risks: [
        'Regulatory pressure on data practices and ad targeting',
        'Competition from TikTok for user attention and ad budgets',
        'Reality Labs investments may not yield near-term returns',
      ],
      furtherResearch: [
        'Track ad revenue growth and average price per ad by region',
        'Assess regulatory outcomes under EU Digital Services Act',
        'Monitor Reality Labs revenue and operating losses',
      ],
    },
    sources: [
      { name: 'Meta Platforms, Inc. Annual Report (10-K)', date: 'Feb 2026', url: 'https://investor.fb.com' },
      { name: 'Meta Q2 2026 Earnings Release', date: 'Jul 2026', url: 'https://investor.fb.com' },
      { name: 'Financial Times', date: 'Jul 2026', url: 'https://www.ft.com' },
      { name: 'TechCrunch', date: 'Jul 2026', url: 'https://techcrunch.com' },
    ],
  },
};

const genericProfiles: ResearchReport[] = [
  {
    companyName: 'Example Corp',
    ticker: 'EXMP',
    completedDate: '08 Aug 2026',
    company: {
      description:
        'A diversified technology company providing software, hardware, and services to enterprise and consumer markets globally.',
      industry: 'Technology',
      products: ['Cloud Platform', 'Enterprise Software', 'Hardware Devices', 'Professional Services'],
      competitors: ['Competitor A', 'Competitor B', 'Competitor C'],
      keyInfo: [
        'Founded in 2001, headquartered in San Francisco, California',
        'Operates in 40+ countries with approximately 25,000 employees',
        'Transitioning to a subscription-based revenue model',
        'Expanding AI capabilities across its product portfolio',
      ],
    },
    financials: {
      headline: [
        { label: 'Revenue', value: '$24.5B' },
        { label: 'Net Income', value: '$4.2B' },
        { label: 'Operating Margin', value: '22%' },
        { label: 'Free Cash Flow', value: '$3.8B' },
      ],
      details: [
        { label: 'Debt', value: '$5.2B' },
        { label: 'ROE', value: '18.5%', explain: 'Return on Equity (ROE) measures how effectively a company generates profit from shareholders\u2019 equity.' },
        { label: 'P/E Ratio', value: '28x', explain: 'Price-to-Earnings (P/E) ratio compares a company\u2019s share price to its earnings per share, indicating how much investors pay per dollar of earnings.' },
        { label: 'Gross Margin', value: '64%', explain: 'Gross Margin shows the percentage of revenue retained after deducting the cost of goods sold.' },
        { label: 'R&D Spending', value: '$3.1B' },
        { label: 'Cash & Equivalents', value: '$8.4B' },
      ],
    },
    news: [
      { headline: 'Quarterly results released', source: 'Investor Relations', date: 'Aug 2, 2026', summary: 'The company reported quarterly revenue in line with consensus, with subscription revenue growing 18% year-over-year.', category: 'earnings' },
      { headline: 'New product announcement', source: 'TechCrunch', date: 'Jul 20, 2026', summary: 'The company announced a new AI-powered enterprise platform with enhanced automation capabilities.', category: 'product' },
      { headline: 'New company announcement', source: 'Bloomberg', date: 'Jul 8, 2026', summary: 'The company announced a strategic acquisition to expand its cloud infrastructure footprint.', category: 'announcement' },
    ],
    summary: {
      strengths: [
        'Diversified revenue across software, hardware, and services',
        'Strong recurring revenue from subscription transition',
        'Healthy balance sheet with significant cash reserves',
      ],
      financialObservations: [
        'Subscription revenue growing as a share of total revenue',
        'Operating margins stable as the business mix shifts',
        'Free cash flow supports ongoing investment and buybacks',
      ],
      recentDevelopments: [
        'Quarterly earnings in line with consensus estimates',
        'New AI-powered enterprise platform launched',
        'Strategic acquisition announced to expand cloud footprint',
      ],
      risks: [
        'Competition from larger cloud providers',
        'Transition to subscription model may pressure near-term revenue',
        'Integration risk associated with recent acquisition',
      ],
      furtherResearch: [
        'Track subscription revenue growth and net retention rates',
        'Assess competitive positioning against larger cloud platforms',
        'Review acquisition integration progress and synergy realization',
      ],
    },
    sources: [
      { name: 'Company Annual Report (10-K)', date: 'Mar 2026', url: '#' },
      { name: 'Q2 2026 Earnings Release', date: 'Aug 2026', url: '#' },
      { name: 'Bloomberg', date: 'Jul 2026', url: '#' },
      { name: 'TechCrunch', date: 'Jul 2026', url: '#' },
    ],
  },
];

const changeSummaries = [
  'New earnings announcement',
  'New regulatory development',
  'New company announcement',
  'New product announcement',
  'Updated financial guidance',
  'Executive leadership change',
];

export function generateReport(companyName: string): ResearchReport {
  const key = companyName.trim().toLowerCase();
  const normalized =
    key === 'apple' ? 'Apple' :
    key === 'nvidia' || key === 'nvda' ? 'NVIDIA' :
    key === 'tesla' || key === 'tsla' ? 'Tesla' :
    key === 'microsoft' || key === 'msft' ? 'Microsoft' :
    key === 'amazon' || key === 'amzn' ? 'Amazon' :
    key === 'google' || key === 'alphabet' || key === 'googl' ? 'Google' :
    key === 'meta' || key === 'facebook' || key === 'fb' ? 'Meta' :
    null;

  if (normalized && companyProfiles[normalized]) {
    const profile = companyProfiles[normalized] as ResearchReport;
    return {
      ...profile,
      companyName: normalized,
      completedDate: new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }),
    };
  }

  const generic = genericProfiles[0];
  return {
    ...generic,
    companyName: companyName.trim(),
    ticker: companyName.trim().substring(0, 4).toUpperCase(),
    completedDate: new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }),
  };
}

export function getChangeSummary(companyName: string): string {
  const seed = companyName.length % changeSummaries.length;
  return changeSummaries[seed];
}

export const researchSteps = [
  'Understanding the company',
  'Reviewing financial information',
  'Reviewing important news',
  'Preparing your research',
];

export function mapCompanyAnalysisToResearchReport(
  response: CompanyAnalysisResponse
): ResearchReport {
  return {
    companyName:
      response.companyName || response.symbol,

    ticker:
      response.symbol,

    completedDate:
      response.generatedAt
        ? new Date(response.generatedAt).toLocaleDateString()
        : new Date().toLocaleDateString(),

    company: {
      description:
        response.summary || 'No company summary available.',

      industry:
        response.industry || 'Not available',

      products: [],

      competitors: [],

      keyInfo: [
        response.sector
          ? `Sector: ${response.sector}`
          : '',
        response.exchange
          ? `Exchange: ${response.exchange}`
          : '',
        response.marketCap
          ? `Market Cap: ${response.marketCap}`
          : '',
      ].filter(Boolean),
    },

    financials: {
      headline: response.financialAnalysis
        ? [
            {
              label: 'Financial Analysis',
              value: response.financialAnalysis,
            },
          ]
        : [],

      details: [],
    },

    news: response.newsAnalysis
      ? [
          {
            headline: 'AI News Analysis',
            source: response.provider || 'AI Analysis',
            date: response.generatedAt
              ? new Date(response.generatedAt).toLocaleDateString()
              : new Date().toLocaleDateString(),
            summary: response.newsAnalysis,
            category: 'announcement',
          },
        ]
      : [],

    summary: {
      strengths:
        response.strengths || [],

      financialObservations:
        response.financialAnalysis
          ? [response.financialAnalysis]
          : [],

      recentDevelopments:
        response.newsAnalysis
          ? [response.newsAnalysis]
          : [],

      risks:
        response.risks || [],

      furtherResearch:
        response.opportunities || [],
    },

    sources: [],
  };
}
