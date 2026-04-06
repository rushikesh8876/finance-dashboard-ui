import {
    ResponsiveContainer,
    LineChart,
    Line,
    Tooltip,
    XAxis,
    YAxis,
    CartesianGrid,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts'

const money = (value) =>
    new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(value)

function ChartsSection({ transactions }) {
    const monthlyMap = transactions.reduce((acc, item) => {
        const month = new Date(item.date).toLocaleString('en-IN', { month: 'short' })
        if (!acc[month]) {
            acc[month] = { month, income: 0, expenses: 0, balance: 0 }
        }
        if (item.type === 'income') acc[month].income += item.amount
        if (item.type === 'expense') acc[month].expenses += item.amount
        acc[month].balance = acc[month].income - acc[month].expenses
        return acc
    }, {})

    const monthlyData = Object.values(monthlyMap)

    const categoryMap = transactions
        .filter((item) => item.type === 'expense')
        .reduce((acc, item) => {
            acc[item.category] = (acc[item.category] || 0) + item.amount
            return acc
        }, {})

    const categoryData = Object.entries(categoryMap).map(([name, value]) => ({ name, value }))

    const pieColors = ['#4f46e5', '#0f766e', '#f59e0b', '#ef4444', '#8b5cf6', '#14b8a6', '#3b82f6', '#f97316']

    return (
        <section className="charts-grid">
            <article className="panel">
                <div className="panel-heading">
                    <div>
                        <h3>Balance Trend</h3>
                        <p>Time-based visualization of monthly performance</p>
                    </div>
                </div>
                <div className="chart-wrap">
                    <ResponsiveContainer width="100%" height={320}>
                        <LineChart data={monthlyData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="month" tickLine={false} axisLine={false} />
                            <YAxis tickFormatter={(value) => `₹${value}`} tickLine={false} axisLine={false} />
                            <Tooltip formatter={(value) => money(value)} />
                            <Line type="monotone" dataKey="balance" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </article>

            <article className="panel">
                <div className="panel-heading">
                    <div>
                        <h3>Expense Breakdown</h3>
                        <p>Categorical visualization of spending distribution</p>
                    </div>
                </div>
                <div className="chart-wrap">
                    <ResponsiveContainer width="100%" height={320}>
                        <PieChart>
                            <Pie data={categoryData} dataKey="value" nameKey="name" innerRadius={70} outerRadius={105} paddingAngle={3}>
                                {categoryData.map((entry, index) => (
                                    <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value) => money(value)} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </article>
        </section>
    )
}

export default ChartsSection