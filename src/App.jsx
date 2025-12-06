import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import GettingStarted from './pages/GettingStarted'
import Queries from './pages/Queries'
import Mutations from './pages/Mutations'
import Caching from './pages/Caching'
import './App.css'

function App() {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/getting-started', label: 'Getting Started' },
    { path: '/queries', label: 'Queries' },
    { path: '/mutations', label: 'Mutations' },
    { path: '/caching', label: 'Caching' },
  ]

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">TanStack Query</h1>
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={location.pathname === item.path ? 'active' : ''}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/getting-started" element={<GettingStarted />} />
          <Route path="/queries" element={<Queries />} />
          <Route path="/mutations" element={<Mutations />} />
          <Route path="/caching" element={<Caching />} />
        </Routes>
      </main>
    </div>
  )
}

export default App


