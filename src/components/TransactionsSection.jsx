import { useMemo } from 'react'
import { Download, Plus, Search } from 'lucide-react'

const money = (value) =>
    new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(value)

function TransactionsSection({
    transactions,
    role,
    filters,
    setFilters,
    onOpenAdd
}) {
    const categories = [...new Set(transactions.map((item) => item.category))]

    const filteredTransactions = useMemo(() => {
        let list = [...transactions]

        if (filters.search) {
            list = list.filter((item) =>
                `${item.title} ${item.category} ${item.type}`.toLowerCase().includes(filters.search.toLowerCase())
            )
        }

        if (filters.type !== 'all') {
            list = list.filter((item) => item.type === filters.type)
        }

        if (filters.category !== 'all') {
            list = list.filter((item) => item.category === filters.category)
        }

        if (filters.sortBy === 'newest') {
            list.sort((a, b) => new Date(b.date) - new Date(a.date))
        }

        if (filters.sortBy === 'oldest') {
            list.sort((a, b) => new Date(a.date) - new Date(b.date))
        }

        if (filters.sortBy === 'highest') {
            list.sort((a, b) => b.amount - a.amount)
        }

        if (filters.sortBy === 'lowest') {
            list.sort((a, b) => a.amount - b.amount)
        }

        return list
    }, [transactions, filters])

    const exportCSV = () => {
        const rows = [
            ['Date', 'Title', 'Amount', 'Category', 'Type'],
            ...filteredTransactions.map((item) => [item.date, item.title, item.amount, item.category, item.type])
        ]

        const csvContent = rows.map((row) => row.join(',')).join('\n')
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', 'transactions.csv')
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }

    return (
        <section className="panel">
            <div className="panel-heading panel-actions-wrap">
                <div>
                    <h3>Transactions</h3>
                    <p>Search, sort, and filter your financial activity</p>
                </div>

                <div className="toolbar-actions">
                    <button className="secondary-btn" onClick={exportCSV}>
                        <Download size={16} />
                        Export CSV
                    </button>

                    {role === 'admin' && (
                        <button className="primary-btn" onClick={onOpenAdd}>
                            <Plus size={16} />
                            Add Transaction
                        </button>
                    )}
                </div>
            </div>

            <div className="filters-grid">
                <label className="search-box">
                    <Search size={16} />
                    <input
                        type="text"
                        placeholder="Search title, category or type"
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    />
                </label>

                <select value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })}>
                    <option value="all">All types</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>

                <select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
                    <option value="all">All categories</option>
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>

                <select value={filters.sortBy} onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}>
                    <option value="newest">Sort by newest</option>
                    <option value="oldest">Sort by oldest</option>
                    <option value="highest">Sort by highest amount</option>
                    <option value="lowest">Sort by lowest amount</option>
                </select>
            </div>

            {filteredTransactions.length === 0 ? (
                <div className="empty-state">
                    <h4>No transactions found</h4>
                    <p>Try changing your filters or search term to see matching records.</p>
                </div>
            ) : (
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Type</th>
                                <th>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.date}</td>
                                    <td>{item.title}</td>
                                    <td>
                                        <span className="table-chip">{item.category}</span>
                                    </td>
                                    <td>
                                        <span className={item.type === 'income' ? 'status income' : 'status expense'}>
                                            {item.type}
                                        </span>
                                    </td>
                                    <td className={item.type === 'income' ? 'amount income-text' : 'amount expense-text'}>
                                        {item.type === 'income' ? '+' : '-'} {money(item.amount)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    )
}

export default TransactionsSection