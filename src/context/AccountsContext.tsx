import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  formatCurrency,
  formatTransferDate,
  initialAccounts,
  initialTransactions,
  type Account,
  type Transaction,
} from '../data/accounts'

type TransferResult =
  | { success: true; amount: number; fromAccountId: string; toAccountId: string }
  | { success: false; error: string }

type DepositResult =
  | { success: true; amount: number; accountId: string; fundingSourceLabel: string }
  | { success: false; error: string }

type AccountsContextValue = {
  accounts: Account[]
  transactions: Transaction[]
  getAccountById: (accountId: string) => Account | undefined
  getTransactionsForAccount: (accountId: string) => Transaction[]
  transferFunds: (
    fromAccountId: string,
    toAccountId: string,
    amount: number,
  ) => TransferResult
  depositFunds: (
    accountId: string,
    amount: number,
    fundingSourceLabel: string,
  ) => DepositResult
}

const AccountsContext = createContext<AccountsContextValue | null>(null)

export function AccountsProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<Account[]>(initialAccounts)
  const [transactions, setTransactions] = useState<Transaction[]>(
    initialTransactions,
  )

  const getAccountById = useCallback(
    (accountId: string) => accounts.find((account) => account.id === accountId),
    [accounts],
  )

  const getTransactionsForAccount = useCallback(
    (accountId: string) =>
      transactions.filter((transaction) => transaction.accountId === accountId),
    [transactions],
  )

  const transferFunds = useCallback(
    (fromAccountId: string, toAccountId: string, amount: number): TransferResult => {
      if (fromAccountId === toAccountId) {
        return { success: false, error: 'Choose two different accounts.' }
      }

      if (!Number.isFinite(amount) || amount <= 0) {
        return { success: false, error: 'Enter an amount greater than zero.' }
      }

      const fromAccount = accounts.find((account) => account.id === fromAccountId)
      const toAccount = accounts.find((account) => account.id === toAccountId)

      if (!fromAccount || !toAccount) {
        return { success: false, error: 'Selected account could not be found.' }
      }

      if (fromAccount.balance < amount) {
        return {
          success: false,
          error: `Insufficient funds. Available: ${formatCurrency(fromAccount.balance)}`,
        }
      }

      const transferDate = formatTransferDate(new Date())
      const timestamp = Date.now()

      setAccounts((current) =>
        current.map((account) => {
          if (account.id === fromAccountId) {
            return { ...account, balance: account.balance - amount }
          }
          if (account.id === toAccountId) {
            return { ...account, balance: account.balance + amount }
          }
          return account
        }),
      )

      setTransactions((current) => [
        {
          id: `tx-out-${timestamp}`,
          accountId: fromAccountId,
          description: `Transfer to ${toAccount.name}`,
          date: transferDate,
          amount: -amount,
        },
        {
          id: `tx-in-${timestamp}`,
          accountId: toAccountId,
          description: `Transfer from ${fromAccount.name}`,
          date: transferDate,
          amount,
        },
        ...current,
      ])

      return { success: true, amount, fromAccountId, toAccountId }
    },
    [accounts],
  )

  const depositFunds = useCallback(
    (accountId: string, amount: number, fundingSourceLabel: string): DepositResult => {
      if (!Number.isFinite(amount) || amount <= 0) {
        return { success: false, error: 'Enter an amount greater than zero.' }
      }

      const account = accounts.find((item) => item.id === accountId)

      if (!account) {
        return { success: false, error: 'Selected account could not be found.' }
      }

      const depositDate = formatTransferDate(new Date())
      const timestamp = Date.now()

      setAccounts((current) =>
        current.map((item) =>
          item.id === accountId
            ? { ...item, balance: item.balance + amount }
            : item,
        ),
      )

      setTransactions((current) => [
        {
          id: `tx-deposit-${timestamp}`,
          accountId,
          description: `Deposit from ${fundingSourceLabel}`,
          date: depositDate,
          amount,
        },
        ...current,
      ])

      return { success: true, amount, accountId, fundingSourceLabel }
    },
    [accounts],
  )

  const value = useMemo(
    () => ({
      accounts,
      transactions,
      getAccountById,
      getTransactionsForAccount,
      transferFunds,
      depositFunds,
    }),
    [accounts, transactions, getAccountById, getTransactionsForAccount, transferFunds, depositFunds],
  )

  return (
    <AccountsContext.Provider value={value}>{children}</AccountsContext.Provider>
  )
}

export function useAccounts() {
  const context = useContext(AccountsContext)
  if (!context) {
    throw new Error('useAccounts must be used within an AccountsProvider')
  }
  return context
}
