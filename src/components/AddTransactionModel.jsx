import { useState } from 'react'
import { X } from 'lucide-react'

function AddTransactionModal({ open, setOpen, onAdd }) {
    const [form, setForm] = useState({
        title: '',
        date: '',
        amount: '',
        category: '',
        type: 'expense'
    })

    if (!open) return null

    const submit = (e) => {
        e.preventDefault()
        if (!form.title || !form.date || !form.amount || !form.category || !form.type) return

        onAdd({
            id: Date.now(),
            title: form.title,
            date: form.date,
            amount: Number(form.amount),
            category: form.category,
            type: form.type
        })

        setForm({
            title: '',
            date: '',
            amount: '',
            category: '',
            type: 'expense'
        })

        setOpen(false)
    }

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-head">
                    <div>
                        <h3>Add Transaction</h3>
                        <p>Create a new income or expense entry</p>
                    </div>
                    <button className="icon-btn" onClick={() => setOpen(false)}>
                        <X size={18} />
                    </button>
                </div>

                <form className="modal-form" onSubmit={submit}>
                    <div className="field-grid">
                        <label>
                            <span>Title</span>
                            <input
                                type="text"
                                value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                placeholder="Transaction title"
                            />
                        </label>

                        <label>
                            <span>Date</span>
                            <input
                                type="date"
                                value={form.date}
                                onChange={(e) => setForm({ ...form, date: e.target.value })}
                            />
                        </label>

                        <label>
                            <span>Amount</span>
                            <input
                                type="number"
                                value={form.amount}
                                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                                placeholder="0"
                            />
                        </label>

                        <label>
                            <span>Category</span>
                            <input
                                type="text"
                                value={form.category}
                                onChange={(e) => setForm({ ...form, category: e.target.value })}
                                placeholder="Food, Salary, Utilities"
                            />
                        </label>

                        <label>
                            <span>Type</span>
                            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                                <option value="expense">Expense</option>
                                <option value="income">Income</option>
                            </select>
                        </label>
                    </div>

                    <div className="modal-actions">
                        <button type="button" className="ghost-btn" onClick={() => setOpen(false)}>
                            Cancel
                        </button>
                        <button type="submit" className="primary-btn">
                            Save Transaction
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddTransactionModal