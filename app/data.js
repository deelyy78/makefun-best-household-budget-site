// HearthBudget — the Morgan family's November 2026 ledger.
// One source of truth: every page computes its figures live from this file.
// November totals: income $7,050.00, spending $4,785.73, left $2,264.27,
// savings moved to goals $930.00.

export const FAMILY = {
  name: 'The Morgan Family',
  month: 'November 2026',
  members: ['Alex', 'Priya', 'Mia', 'Noah'],
  adults: ['Alex', 'Priya'],
};

export const CATEGORIES = [
  { name: 'Salary', kind: 'income', group: 'income', plan: 6400 },
  { name: 'Freelance', kind: 'income', group: 'income', plan: 650 },
  { name: 'Housing', kind: 'spending', group: 'needs', plan: 1450 },
  { name: 'Groceries', kind: 'spending', group: 'needs', plan: 820 },
  { name: 'Utilities', kind: 'spending', group: 'needs', plan: 310 },
  { name: 'Transport', kind: 'spending', group: 'needs', plan: 380 },
  { name: 'Insurance', kind: 'spending', group: 'needs', plan: 290 },
  { name: 'Health', kind: 'spending', group: 'needs', plan: 275 },
  { name: 'Dining Out', kind: 'spending', group: 'wants', plan: 720 },
  { name: 'Entertainment', kind: 'spending', group: 'wants', plan: 580 },
  { name: 'Clothing', kind: 'spending', group: 'wants', plan: 640 },
  { name: 'Subscriptions', kind: 'spending', group: 'wants', plan: 175 },
  { name: 'Savings', kind: 'transfer', group: 'savings', plan: 1410 },
];

// 38 transactions: 2 income + 35 spending + 1 savings transfer.
// Spending by category: Housing 1450.00, Groceries 812.44, Utilities 298.17,
// Transport 361.90, Insurance 290.00, Health 246.55, Dining Out 668.20,
// Entertainment 402.10, Clothing 118.45, Subscriptions 137.92 = 4,785.73.
export const TRANSACTIONS = [
  { id: 1, day: 1, payee: 'Northwind Payroll', category: 'Salary', member: 'Alex', type: 'income', amount: 6400.0 },
  { id: 2, day: 1, payee: 'Maple Court rent', category: 'Housing', member: 'Shared', type: 'expense', amount: 1450.0 },
  { id: 3, day: 2, payee: 'Transfer to savings goals', category: 'Savings', member: 'Shared', type: 'transfer', amount: 930.0 },
  { id: 4, day: 2, payee: "Luigi's trattoria", category: 'Dining Out', member: 'Shared', type: 'expense', amount: 86.4 },
  { id: 5, day: 3, payee: 'GreenMart weekly shop', category: 'Groceries', member: 'Priya', type: 'expense', amount: 142.3 },
  { id: 6, day: 3, payee: 'Cinema — two tickets', category: 'Entertainment', member: 'Shared', type: 'expense', amount: 89.0 },
  { id: 7, day: 4, payee: 'Metro monthly pass', category: 'Transport', member: 'Alex', type: 'expense', amount: 120.0 },
  { id: 8, day: 5, payee: 'City Power electric', category: 'Utilities', member: 'Shared', type: 'expense', amount: 148.9 },
  { id: 9, day: 5, payee: 'Music streaming', category: 'Subscriptions', member: 'Shared', type: 'expense', amount: 15.49 },
  { id: 10, day: 6, payee: 'Pharmacy — CVS', category: 'Health', member: 'Priya', type: 'expense', amount: 45.0 },
  { id: 11, day: 7, payee: 'GreenMart weekly shop', category: 'Groceries', member: 'Alex', type: 'expense', amount: 96.75 },
  { id: 12, day: 7, payee: 'Cloud storage 200 GB', category: 'Subscriptions', member: 'Shared', type: 'expense', amount: 12.99 },
  { id: 13, day: 8, payee: 'Sushi night — Kaito', category: 'Dining Out', member: 'Shared', type: 'expense', amount: 124.75 },
  { id: 14, day: 8, payee: 'FiberNet internet', category: 'Utilities', member: 'Shared', type: 'expense', amount: 86.4 },
  { id: 15, day: 9, payee: 'Concert — local band', category: 'Entertainment', member: 'Shared', type: 'expense', amount: 210.0 },
  { id: 16, day: 10, payee: 'Costco bulk run', category: 'Groceries', member: 'Shared', type: 'expense', amount: 188.4 },
  { id: 17, day: 10, payee: "Kids' winter coats", category: 'Clothing', member: 'Shared', type: 'expense', amount: 42.5 },
  { id: 18, day: 11, payee: 'Fuel — Shell', category: 'Transport', member: 'Alex', type: 'expense', amount: 84.5 },
  { id: 19, day: 12, payee: 'City Water', category: 'Utilities', member: 'Shared', type: 'expense', amount: 62.87 },
  { id: 20, day: 12, payee: 'Café Luna brunch', category: 'Dining Out', member: 'Priya', type: 'expense', amount: 58.2 },
  { id: 21, day: 13, payee: 'Dental checkup — Mia', category: 'Health', member: 'Shared', type: 'expense', amount: 128.55 },
  { id: 22, day: 14, payee: 'Freelance — design retainer', category: 'Freelance', member: 'Priya', type: 'income', amount: 650.0 },
  { id: 23, day: 14, payee: 'GreenMart weekly shop', category: 'Groceries', member: 'Priya', type: 'expense', amount: 121.55 },
  { id: 24, day: 15, payee: 'Home insurance — annual', category: 'Insurance', member: 'Shared', type: 'expense', amount: 290.0 },
  { id: 25, day: 15, payee: 'Alex — work shirts', category: 'Clothing', member: 'Alex', type: 'expense', amount: 35.95 },
  { id: 26, day: 16, payee: 'Burger joint — family', category: 'Dining Out', member: 'Shared', type: 'expense', amount: 142.6 },
  { id: 27, day: 17, payee: 'Board game café', category: 'Entertainment', member: 'Shared', type: 'expense', amount: 87.11 },
  { id: 28, day: 18, payee: 'Fuel — Shell', category: 'Transport', member: 'Priya', type: 'expense', amount: 92.4 },
  { id: 29, day: 18, payee: 'Parking — downtown', category: 'Transport', member: 'Shared', type: 'expense', amount: 65.0 },
  { id: 30, day: 19, payee: 'Farmers market', category: 'Groceries', member: 'Alex', type: 'expense', amount: 154.2 },
  { id: 31, day: 19, payee: 'Meal-kit box', category: 'Subscriptions', member: 'Shared', type: 'expense', amount: 89.0 },
  { id: 32, day: 20, payee: 'Priya — running shoes', category: 'Clothing', member: 'Priya', type: 'expense', amount: 40.0 },
  { id: 33, day: 21, payee: 'Optometrist — Alex', category: 'Health', member: 'Alex', type: 'expense', amount: 73.0 },
  { id: 34, day: 21, payee: 'News subscription', category: 'Subscriptions', member: 'Shared', type: 'expense', amount: 20.44 },
  { id: 35, day: 22, payee: 'Pizza Friday', category: 'Dining Out', member: 'Shared', type: 'expense', amount: 96.85 },
  { id: 36, day: 23, payee: 'Streaming rental', category: 'Entertainment', member: 'Alex', type: 'expense', amount: 15.99 },
  { id: 37, day: 24, payee: 'GreenMart weekly shop', category: 'Groceries', member: 'Priya', type: 'expense', amount: 109.24 },
  { id: 38, day: 25, payee: 'Thai takeaway', category: 'Dining Out', member: 'Alex', type: 'expense', amount: 159.4 },
];

export const BILLS = [
  { name: 'Rent — Maple Court', amount: 1450.0, dueDay: 1, paid: true },
  { name: 'Electric — City Power', amount: 148.9, dueDay: 5, paid: true },
  { name: 'Internet — FiberNet', amount: 86.4, dueDay: 8, paid: true },
  { name: 'Water — City Water', amount: 62.87, dueDay: 12, paid: true },
  { name: 'Home insurance — annual', amount: 290.0, dueDay: 15, paid: true },
  { name: 'Phone plan', amount: 65.0, dueDay: 18, paid: true },
  { name: 'Gym membership', amount: 42.0, dueDay: 27, paid: false },
  { name: 'Music streaming', amount: 15.49, dueDay: 28, paid: false },
  { name: 'Cloud storage 200 GB', amount: 20.44, dueDay: 29, paid: false },
];

// Monthly goal contributions in November sum to $930:
// Emergency 400 + Holiday 250 + Washing machine 180 + Christmas 100.
export const GOALS = [
  { name: 'Emergency fund', target: 5000, saved: 2350, monthly: 400, finish: 'June 2027' },
  { name: 'Family holiday', target: 2400, saved: 1080, monthly: 250, finish: 'May 2027' },
  { name: 'New washing machine', target: 900, saved: 612, monthly: 180, finish: 'January 2027' },
  { name: 'Christmas gifts', target: 600, saved: 345, monthly: 100, finish: 'February 2027' },
];

export const TREND = [
  { month: 'Jun', income: 7050, spent: 4612.8 },
  { month: 'Jul', income: 7050, spent: 4890.15 },
  { month: 'Aug', income: 7300, spent: 5120.4 },
  { month: 'Sep', income: 7050, spent: 4478.9 },
  { month: 'Oct', income: 7050, spent: 4960.25 },
  { month: 'Nov', income: 7050, spent: 4785.73 },
];
