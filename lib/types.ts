export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: string;
  type: TransactionType;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  type: TransactionType;
}

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Food', color: '#ef4444', type: 'expense' },
  { id: '2', name: 'Rent', color: '#3b82f6', type: 'expense' },
  { id: '3', name: 'Transport', color: '#f59e0b', type: 'expense' },
  { id: '4', name: 'Entertainment', color: '#8b5cf6', type: 'expense' },
  { id: '5', name: 'Salary', color: '#10b981', type: 'income' },
  { id: '6', name: 'Freelance', color: '#06b6d4', type: 'income' },
  { id: '7', name: 'Other', color: '#6b7280', type: 'expense' },
];
