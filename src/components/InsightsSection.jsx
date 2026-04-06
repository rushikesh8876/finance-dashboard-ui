const money = (value) =>
    new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(value)

function InsightsSection({ transactions }) {
    const expenses = transactions.filter((item) => item.type === 'expense')

    const highestCategory = Object.entries(
        expenses.reduce((acc, item) => {
            acc[item.category] = (acc[item.category] || 0) + item.amount
            return acc
        }, {})
    ).sort((a, b) => b[1] - a[1])[0]

    const monthly = transactions.reduce((acc, item) => {
        const key = new Date(item.date).toLocaleString('en-US', { month: 'short' })
        if (!acc[key]) acc[key] = { income: 0, expenses: 0 }
        if (item.type === 'income') acc[key].income += item.amount
        if (item.type === 'expense') acc[key].expenses += item.amount
        return acc
    }, {})

    const monthlyEntries = Object.entries(monthly)
    const latest = monthlyEntries[monthlyEntries.length - 1]
    const previous = monthlyEntries[monthlyEntries.length - 2]

    const latestSpent = latest ? latest[1].expenses : 0
    const previousSpent = previous ? previous[1].expenses : 0

    const comparison =
        previousSpent === 0
            ? 'No previous month data available'
            : latestSpent > previousSpent
                ? `Spending increased by ${money(latestSpent - previousSpent)} compared to last month`
                : `Spending decreased by ${money(previousSpent - latestSpent)} compared to last month`

    const income = transactions
        .filter((item) => item.type === 'income')
        .reduce((sum, item) => sum + item.amount, 0)

    const expensesTotal = expenses.reduce((sum, item) => sum + item.amount, 0)

    const savingsRate = income === 0 ? 0 : Math.round(((income - expensesTotal) / income) * 100)

    const insights = [
        {
            title: 'Highest Spending Category',
            value: highestCategory ? highestCategory[0] : 'N/A',
            detail: highestCategory ? `${money(highestCategory[1])} spent in this category` : 'No data available'
        },
        {
            title: 'Monthly Comparison',
            value: latest ? latest[0] : 'N/A',
            detail: comparison
        },
        {
            title: 'Savings Rate',
            value: `${savingsRate}%`,
            detail: 'Calculated from total income and total expenses'
        }
    ]

    return (
        <section className="insights-grid">
            {insights.map((item) => (
                <article className="panel insight-card" key={item.title}>
                    <span className="insight-label">{item.title}</span>
                    <h3>{item.value}</h3>
                    <p>{item.detail}</p>
                </article>
            ))}
        </section>
    )
}

export default InsightsSection