export const mockTransactions = [
  { id: '1', date: '2024-03-01', amount: 5000, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: '2', date: '2024-03-03', amount: 1500, category: 'Housing', type: 'expense', description: 'Rent Payment' },
  { id: '3', date: '2024-03-06', amount: 250, category: 'Groceries', type: 'expense', description: 'Whole Foods' },
  { id: '4', date: '2024-03-08', amount: 120, category: 'Utilities', type: 'expense', description: 'Electric Bill' },
  { id: '5', date: '2024-03-12', amount: 150, category: 'Entertainment', type: 'expense', description: 'Netflix & Spotify' },
  { id: '6', date: '2024-03-15', amount: 60, category: 'Transport', type: 'expense', description: 'Gas Station' },
  { id: '7', date: '2024-03-18', amount: 1200, category: 'Freelance', type: 'income', description: 'Client Project' },
  { id: '8', date: '2024-03-22', amount: 90, category: 'Dining', type: 'expense', description: 'Dinner out' },
  { id: '9', date: '2024-03-25', amount: 300, category: 'Healthcare', type: 'expense', description: 'Dental Checkup' },
  { id: '10', date: '2024-03-28', amount: 80, category: 'Groceries', type: 'expense', description: 'Trader Joes' },
];

export const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investments', 'Gifts', 'Other'],
  expense: ['Housing', 'Groceries', 'Utilities', 'Entertainment', 'Transport', 'Dining', 'Healthcare', 'Shopping', 'Other']
};
