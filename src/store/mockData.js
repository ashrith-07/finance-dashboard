const daysBack = (daysAgo, hour = 9, minute = 0) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
};

export const MOCK_TRANSACTIONS = [
  // Current Month (0-30 days ago)
  { id: 'tx_01', date: daysBack(1, 10, 15), amount: 18750.00, category: 'Investment', name: 'Acme Corp — Q1 SaaS License Renewal', type: 'income', note: 'Annual seat expansion' },
  { id: 'tx_02', date: daysBack(4, 8, 0), amount: -12400.00, category: 'Salary', name: 'Engineering Team Payroll', type: 'expense', note: 'Semi-monthly' },
  { id: 'tx_03', date: daysBack(10, 14, 30), amount: 4200.00, category: 'Freelance', name: 'Meridian Analytics', type: 'income', note: 'Advisory retainer' },
  { id: 'tx_04', date: daysBack(15, 9, 30), amount: -890.00, category: 'Utilities', name: 'AWS — EC2 & RDS Compute', type: 'expense', note: 'Production cluster' },
  { id: 'tx_05', date: daysBack(22, 11, 0), amount: -1750.00, category: 'Entertainment', name: 'Google Ads — Search Campaign', type: 'expense', note: 'Keywords' },
  { id: 'tx_06', date: daysBack(28, 9, 0), amount: 750.00, category: 'Investment', name: 'Mercury Business Account', type: 'income', note: 'Interest Earned' },

  // 1 Month Ago (31-60 days ago)
  { id: 'tx_07', date: daysBack(35, 16, 0), amount: 9800.00, category: 'Investment', name: 'Stratos Capital', type: 'income', note: 'Platform Subscription' },
  { id: 'tx_08', date: daysBack(42, 10, 0), amount: -340.00, category: 'Utilities', name: 'Vercel Pro', type: 'expense', note: 'Hosting' },
  { id: 'tx_09', date: daysBack(48, 9, 0), amount: -2100.00, category: 'Freelance', name: 'UX Design Contract', type: 'expense', note: 'Dashboard redesign' },
  { id: 'tx_10', date: daysBack(55, 14, 0), amount: -520.00, category: 'Utilities', name: 'Linear', type: 'expense', note: 'Issue Tracker' },

  // 2 Months Ago (61-90 days ago)
  { id: 'tx_11', date: daysBack(65, 9, 0), amount: 6500.00, category: 'Freelance', name: 'Novara Retail', type: 'income', note: 'Plan Upgrade' },
  { id: 'tx_12', date: daysBack(72, 16, 0), amount: -4500.00, category: 'Health', name: 'SOC 2 Advisory', type: 'expense', note: 'Audit preparation' },
  { id: 'tx_13', date: daysBack(82, 10, 30), amount: -195.00, category: 'Utilities', name: 'Figma Professional', type: 'expense', note: '3 seats' },
  { id: 'tx_14', date: daysBack(88, 12, 0), amount: -280.00, category: 'Utilities', name: 'Cloudflare', type: 'expense', note: 'CDN traffic' },

  // 3 Months Ago (91-120 days ago)
  { id: 'tx_15', date: daysBack(95, 13, 0), amount: 5100.00, category: 'Freelance', name: 'Vantage Health', type: 'income', note: 'Implementation Services' },
  { id: 'tx_16', date: daysBack(105, 9, 0), amount: -660.00, category: 'Entertainment', name: 'LinkedIn Ads', type: 'expense', note: 'Sponsored Content' },
  { id: 'tx_17', date: daysBack(115, 11, 0), amount: -850.00, category: 'Rent', name: 'WeWork', type: 'expense', note: 'Hot Desk Membership' },
  { id: 'tx_18', date: daysBack(118, 11, 45), amount: 1200.00, category: 'Investment', name: 'Plugin Marketplace', type: 'income', note: 'Commissions payout' },

  // 4 Months Ago (121-150 days ago)
  { id: 'tx_19', date: daysBack(125, 9, 30), amount: -3200.00, category: 'Freelance', name: 'DataBridge Systems', type: 'expense', note: 'API Integration' },
  { id: 'tx_20', date: daysBack(135, 10, 30), amount: 3340.00, category: 'Freelance', name: 'Pinebrook Creative', type: 'income', note: 'Annual Plan' },
  { id: 'tx_21', date: daysBack(145, 10, 0), amount: -420.00, category: 'Utilities', name: 'Datadog', type: 'expense', note: 'APM & Logging' },

  // 5 Months Ago (151-180 days ago)
  { id: 'tx_22', date: daysBack(155, 15, 30), amount: 2250.00, category: 'Freelance', name: 'Fieldstone Logistics', type: 'income', note: 'Monthly SaaS' },
  { id: 'tx_23', date: daysBack(165, 14, 30), amount: -11800.00, category: 'Salary', name: 'Engineering Team Payroll', type: 'expense', note: 'Semi-monthly' },
  { id: 'tx_24', date: daysBack(172, 11, 0), amount: -175.00, category: 'Utilities', name: 'PlanetScale', type: 'expense', note: 'Database Hosting' },
  { id: 'tx_25', date: daysBack(178, 9, 0), amount: -1100.00, category: 'Entertainment', name: 'Webflow', type: 'expense', note: 'CMS & Hosting' },
];
