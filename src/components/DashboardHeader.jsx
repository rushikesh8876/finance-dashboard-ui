import { Moon, Sun, Shield, User, Wallet } from 'lucide-react'

function DashboardHeader({ role, setRole, theme, setTheme }) {
    return (
        <header className="topbar">
            <div className="brand">
                <div className="brand-icon">
                    <Wallet size={20} />
                </div>
                <div>
                    <h1>Finance Dashboard</h1>
                    <p>Track Balance,Income,Expences and Transaction activity</p>
                </div>
            </div>

            <div className="topbar-actions">
                <div className="role-switch">
                    <span className="role-badge">
                        {role === 'admin' ? <Shield size={16} /> : <User size={16} />}
                        {role === 'admin' ? 'Admin' : 'Viewer'}
                    </span>
                    <select value={role} onChange={(e) => setRole(e.target.value)}>
                        <option value="viewer">Viewer</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>

                <button
                    className="theme-toggle"
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                >
                    {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </button>
            </div>
        </header>
    )
}

export default DashboardHeader