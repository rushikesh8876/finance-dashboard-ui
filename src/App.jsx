import { useEffect, useMemo, useState } from 'react'
import DashboardHeader from './components/DashboardHeader'
import OverviewCards from './components/OverviewCards'
import ChartsSection from './components/ChartsSection'
import TransactionsSection from './components/TransactionsSection'
import InsightsSection from './components/InsightsSection'
import AddTransactionModal from './components/AddTransactionModel'
import { seedTransactions } from './data'

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_transactions')
    return saved ? JSON.parse(saved) : seedTransactions
  })

  const [role, setRole] = useState(() => localStorage.getItem('finance_role') || 'viewer')
  const [theme, setTheme] = useState(() => localStorage.getItem('finance_theme') || 'light')

  const [filters, setFilters] = useState({
    search: '',
    type: 'all',
    category: 'all',
    sortBy: 'newest'
  })

  const [openModal, setOpenModal] = useState(false)

  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions))
  }, [transactions])

  useEffect(() => {
    localStorage.setItem('finance_role', role)
  }, [role])

  useEffect(() => {
    localStorage.setItem('finance_theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const addTransaction = (item) => {
    setTransactions((prev) => [item, ...prev])
  }

  const totalRecords = useMemo(() => transactions.length, [transactions])

  return (
    <div className="app-shell">
      <DashboardHeader role={role} setRole={setRole} theme={theme} setTheme={setTheme} />

      <main className="container">
        <section className="hero-panel">
          <div>
            <span className="eyebrow">Smart finance overview</span>
            <h2>Modern financial overview with charts, insights, and role-based behavior</h2>
            <p>
              Track your earnings, monitor spending, and make smarter financial decisions with an intuitive dashboard.            </p>
          </div>
          <div className="hero-meta">
            <div className="hero-box">
              <span>Total Records</span>
              <strong>{totalRecords}</strong>
            </div>
            <div className="hero-box">
              <span>Current Role</span>
              <strong>{role === 'admin' ? 'Admin' : 'Viewer'}</strong>
            </div>
          </div>
        </section>

        <OverviewCards transactions={transactions} />
        <ChartsSection transactions={transactions} />
        <InsightsSection transactions={transactions} />
        <TransactionsSection
          transactions={transactions}
          role={role}
          filters={filters}
          setFilters={setFilters}
          onOpenAdd={() => setOpenModal(true)}
        />
      </main>

      <AddTransactionModal open={openModal} setOpen={setOpenModal} onAdd={addTransaction} />
    </div>
  )
}

export default App