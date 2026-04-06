import { ArrowDownRight, ArrowUpRight, Landmark, TrendingDown, TrendingUp } from 'lucide-react'

const formatCurrency = (value) =>
    new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(value)

function OverviewCards({ transactions }) {
    const income = transactions
        .filter((item) => item.type === 'income')
        .reduce((sum, item) => sum + item.amount, 0)

    const expenses = transactions
        .filter((item) => item.type === 'expense')
        .reduce((sum, item) => sum + item.amount, 0)

    const balance = income - expenses

    const cards = [
        {
            title: 'Total Balance',
            value: formatCurrency(balance),
            subtitle: 'Current net balance',
            icon: <Landmark size={20} />,
            trend: balance >= 0 ? 'Healthy' : 'Negative'
        },
        {
            title: 'Income',
            value: formatCurrency(income),
            subtitle: 'Money received',
            icon: <TrendingUp size={20} />,
            trend: 'Upward'
        },
        {
            title: 'Expenses',
            value: formatCurrency(expenses),
            subtitle: 'Money spent',
            icon: <TrendingDown size={20} />,
            trend: 'Tracked'
        }
    ]

    return (
        <section className="cards-grid">
            {cards.map((card) => (
                <article className="stat-card" key={card.title}>
                    <div className="stat-card-top">
                        <div>
                            <span className="stat-label">{card.title}</span>
                            <h2>{card.value}</h2>
                        </div>
                        <div className="stat-icon">{card.icon}</div>
                    </div>
                    <div className="stat-card-bottom">
                        <span>{card.subtitle}</span>
                        <span className="trend-chip">
                            {card.title === 'Expenses' ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
                            {card.trend}
                        </span>
                    </div>
                </article>
            ))}
        </section>
    )
}

export default OverviewCards