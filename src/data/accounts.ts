export type AccountType = 'checking' | 'savings' | 'student'

export type Account = {
  id: string
  name: string
  type: AccountType
  accountNumber: string
  balance: number
  routingNumber: string
}

export type Transaction = {
  id: string
  accountId: string
  description: string
  date: string
  amount: number
}

export const initialAccounts: Account[] = [
  {
    id: 'checking-1',
    name: 'ApexTrust Advantage Checking',
    type: 'checking',
    accountNumber: '****4821',
    balance: 4287.52,
    routingNumber: '021000089',
  },
  {
    id: 'savings-1',
    name: 'ApexTrust High-Yield Savings',
    type: 'savings',
    accountNumber: '****9034',
    balance: 12450.0,
    routingNumber: '021000089',
  },
  {
    id: 'student-1',
    name: 'ApexTrust Campus Checking',
    type: 'student',
    accountNumber: '****2194',
    balance: 1248.65,
    routingNumber: '021000089',
  },
]

export const initialTransactions: Transaction[] = [
  {
    id: 'tx-1',
    accountId: 'checking-1',
    description: 'Direct Deposit — Employer',
    date: 'Jul 28, 2026',
    amount: 2450.0,
  },
  {
    id: 'tx-2',
    accountId: 'checking-1',
    description: 'Whole Foods Market',
    date: 'Jul 27, 2026',
    amount: -84.32,
  },
  {
    id: 'tx-3',
    accountId: 'checking-1',
    description: 'Transfer to Savings',
    date: 'Jul 25, 2026',
    amount: -500.0,
  },
  {
    id: 'tx-4',
    accountId: 'checking-1',
    description: 'ATM Withdrawal',
    date: 'Jul 24, 2026',
    amount: -120.0,
  },
  {
    id: 'tx-5',
    accountId: 'checking-1',
    description: 'Electric Utility — AutoPay',
    date: 'Jul 22, 2026',
    amount: -156.48,
  },
  {
    id: 'tx-6',
    accountId: 'savings-1',
    description: 'Interest Payment',
    date: 'Jul 31, 2026',
    amount: 44.12,
  },
  {
    id: 'tx-7',
    accountId: 'savings-1',
    description: 'Transfer from Checking',
    date: 'Jul 25, 2026',
    amount: 500.0,
  },
  {
    id: 'tx-8',
    accountId: 'savings-1',
    description: 'Interest Payment',
    date: 'Jun 30, 2026',
    amount: 41.88,
  },
  {
    id: 'tx-9',
    accountId: 'savings-1',
    description: 'Mobile Deposit',
    date: 'Jun 18, 2026',
    amount: 250.0,
  },
  {
    id: 'tx-10',
    accountId: 'savings-1',
    description: 'Transfer to Checking',
    date: 'Jun 5, 2026',
    amount: -200.0,
  },
  {
    id: 'tx-11',
    accountId: 'student-1',
    description: 'Campus bookstore',
    date: 'Jul 29, 2026',
    amount: -86.42,
  },
  {
    id: 'tx-12',
    accountId: 'student-1',
    description: 'Financial aid disbursement',
    date: 'Jul 25, 2026',
    amount: 1850.0,
  },
  {
    id: 'tx-13',
    accountId: 'student-1',
    description: 'Spotify Student',
    date: 'Jul 22, 2026',
    amount: -5.99,
  },
  {
    id: 'tx-14',
    accountId: 'student-1',
    description: 'Venmo transfer in',
    date: 'Jul 20, 2026',
    amount: 120.0,
  },
  {
    id: 'tx-15',
    accountId: 'student-1',
    description: 'Campus dining hall',
    date: 'Jul 18, 2026',
    amount: -14.75,
  },
]

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function formatAccountTypeLabel(type: AccountType) {
  switch (type) {
    case 'checking':
      return 'Checking'
    case 'savings':
      return 'Savings'
    case 'student':
      return 'Student Banking'
  }
}

export function formatTransferDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}
