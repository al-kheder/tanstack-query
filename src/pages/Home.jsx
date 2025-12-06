import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="page">
      <div className="hero">
        <h1>Learn TanStack Query</h1>
        <p className="subtitle">
          From Beginner to Senior Level - Master Server State Management
        </p>
        <p className="description">
          TanStack Query (formerly React Query) solves the complex problems of 
          fetching, caching, synchronizing and updating server state in React applications. 
          Learn step-by-step from basics to advanced patterns.
        </p>
        <Link to="/getting-started" className="cta-button">
          Start Learning →
        </Link>
      </div>

      <div className="section">
        <h2>What Problems Does TanStack Query Solve?</h2>
        <div className="problems-grid">
          <div className="problem-card">
            <h3>❌ The Old Way</h3>
            <ul>
              <li>Manual loading states with useState</li>
              <li>Error handling in every component</li>
              <li>No automatic caching</li>
              <li>Duplicate API calls</li>
              <li>Complex refetching logic</li>
              <li>Stale data issues</li>
            </ul>
          </div>
          <div className="problem-card solution">
            <h3>✅ With TanStack Query</h3>
            <ul>
              <li>Automatic loading/error states</li>
              <li>Built-in error handling</li>
              <li>Smart caching out of the box</li>
              <li>Request deduplication</li>
              <li>Background refetching</li>
              <li>Always fresh data</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="section">
        <h2>Learning Path</h2>
        <div className="learning-path">
          <div className="path-level beginner">
            <div className="level-badge">Beginner</div>
            <h3>Foundation</h3>
            <ul>
              <li>Understanding the problem</li>
              <li>Installation & setup</li>
              <li>Basic queries</li>
              <li>Loading & error states</li>
            </ul>
          </div>
          <div className="path-level intermediate">
            <div className="level-badge">Intermediate</div>
            <h3>Core Concepts</h3>
            <ul>
              <li>Query keys & functions</li>
              <li>Mutations</li>
              <li>Cache invalidation</li>
              <li>Query options</li>
            </ul>
          </div>
          <div className="path-level advanced">
            <div className="level-badge">Advanced</div>
            <h3>Expert Patterns</h3>
            <ul>
              <li>Advanced caching strategies</li>
              <li>Optimistic updates</li>
              <li>Infinite queries</li>
              <li>Parallel queries</li>
              <li>Custom hooks</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="topics">
        <h2>Step-by-Step Tutorials</h2>
        <div className="topic-grid">
          <Link to="/getting-started" className="topic-card">
            <div className="difficulty beginner">Beginner</div>
            <h3>Getting Started</h3>
            <p>Learn what problems TanStack Query solves and set up your first query</p>
          </Link>
          <Link to="/queries" className="topic-card">
            <div className="difficulty intermediate">Beginner → Intermediate</div>
            <h3>Queries</h3>
            <p>Master data fetching from simple to complex scenarios</p>
          </Link>
          <Link to="/mutations" className="topic-card">
            <div className="difficulty intermediate">Intermediate</div>
            <h3>Mutations</h3>
            <p>Create, update, and delete data with step-by-step examples</p>
          </Link>
          <Link to="/caching" className="topic-card">
            <div className="difficulty advanced">Intermediate → Advanced</div>
            <h3>Caching</h3>
            <p>Deep dive into cache management and optimization</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

