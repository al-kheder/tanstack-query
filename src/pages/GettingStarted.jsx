import CodeBlock from '../components/CodeBlock'

export default function GettingStarted() {
  const problemCode = `// ❌ THE PROBLEM: Manual state management
function Todos() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    fetch('https://api.example.com/todos')
      .then(res => res.json())
      .then(data => {
        setTodos(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>
  
  return (
    <ul>
      {todos.map(todo => <li key={todo.id}>{todo.title}</li>)}
    </ul>
  )
}`

  const solutionCode = `// ✅ THE SOLUTION: TanStack Query
import { useQuery } from '@tanstack/react-query'

function Todos() {
  const { data: todos, isLoading, error } = useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
      const res = await fetch('https://api.example.com/todos')
      if (!res.ok) throw new Error('Failed to fetch')
      return res.json()
    }
  })

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>
  
  return (
    <ul>
      {todos?.map(todo => <li key={todo.id}>{todo.title}</li>)}
    </ul>
  )
}`

  const installCode = `npm install @tanstack/react-query`

  const step1Code = `// Step 1: Create a QueryClient instance
import { QueryClient } from '@tanstack/react-query'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})`

  const step2Code = `// Step 2: Wrap your app with QueryClientProvider
import { QueryClientProvider } from '@tanstack/react-query'

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <YourComponents />
    </QueryClientProvider>
  )
}`

  const step3Code = `// Step 3: Use useQuery hook in your components
import { useQuery } from '@tanstack/react-query'

function Todos() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos
  })
  
  // Component logic...
}`

  const completeSetupCode = `// Complete setup example
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useQuery } from '@tanstack/react-query'

// 1. Create client (usually in a separate file)
const queryClient = new QueryClient()

// 2. Wrap app
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Todos />
    </QueryClientProvider>
  )
}

// 3. Use in components
function Todos() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
      const res = await fetch('https://api.example.com/todos')
      return res.json()
    }
  })

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error!</div>
  
  return <div>{/* render data */}</div>
}`

  const firstQueryCode = `import { useQuery } from '@tanstack/react-query'

function Todos() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
      const response = await fetch('https://api.example.com/todos')
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
      return response.json()
    }
  })

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>

  return (
    <ul>
      {data?.map(todo => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  )
}`

  return (
    <div className="page">
      <div className="difficulty-badge beginner">Beginner Level</div>
      <h1>Getting Started</h1>
      
      <section className="section">
        <h2>Understanding the Problem</h2>
        <p>
          Before TanStack Query, managing server state in React was tedious and error-prone. 
          Let's see what problems we're solving:
        </p>
        
        <div className="comparison">
          <div className="comparison-item problem">
            <h3>❌ Problems with Manual Approach</h3>
            <ul>
              <li>Boilerplate code for loading/error states</li>
              <li>No automatic caching - refetch on every mount</li>
              <li>Duplicate requests when multiple components need same data</li>
              <li>No background refetching - stale data</li>
              <li>Complex cache invalidation logic</li>
              <li>Race conditions with multiple requests</li>
            </ul>
          </div>
        </div>

        <h3>Before: Manual State Management</h3>
        <CodeBlock code={problemCode} language="jsx" />
        
        <h3>After: With TanStack Query</h3>
        <CodeBlock code={solutionCode} language="jsx" />
        
        <div className="benefits-box">
          <h4>What You Get Automatically:</h4>
          <ul>
            <li>✅ Automatic loading and error states</li>
            <li>✅ Smart caching - no duplicate requests</li>
            <li>✅ Background refetching for fresh data</li>
            <li>✅ Request deduplication</li>
            <li>✅ Automatic retries on failure</li>
            <li>✅ Cache invalidation helpers</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>Step-by-Step Installation</h2>
        
        <div className="step">
          <div className="step-number">1</div>
          <div className="step-content">
            <h3>Install the Package</h3>
            <p>Install TanStack Query using npm or yarn:</p>
            <CodeBlock code={installCode} language="bash" />
          </div>
        </div>

        <div className="step">
          <div className="step-number">2</div>
          <div className="step-content">
            <h3>Create QueryClient</h3>
            <p>
              Create a QueryClient instance. This manages the cache and configuration 
              for all your queries:
            </p>
            <CodeBlock code={step1Code} language="jsx" />
          </div>
        </div>

        <div className="step">
          <div className="step-number">3</div>
          <div className="step-content">
            <h3>Wrap Your App</h3>
            <p>
              Provide the QueryClient to your entire app using QueryClientProvider. 
              This makes TanStack Query available to all components:
            </p>
            <CodeBlock code={step2Code} language="jsx" />
          </div>
        </div>

        <div className="step">
          <div className="step-number">4</div>
          <div className="step-content">
            <h3>Start Using Queries</h3>
            <p>
              Now you can use the <code>useQuery</code> hook in any component:
            </p>
            <CodeBlock code={step3Code} language="jsx" />
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Complete Setup Example</h2>
        <p>Here's a complete working example combining all steps:</p>
        <CodeBlock code={completeSetupCode} language="jsx" />
      </section>

      <section className="section">
        <h2>Your First Query - Step by Step</h2>
        <p>Let's break down your first query implementation:</p>
        
        <div className="step-by-step">
          <div className="step-item">
            <h4>Step 1: Import useQuery</h4>
            <CodeBlock code={`import { useQuery } from '@tanstack/react-query'`} language="jsx" />
          </div>

          <div className="step-item">
            <h4>Step 2: Define queryKey</h4>
            <p>The queryKey uniquely identifies this query in the cache:</p>
            <CodeBlock code={`queryKey: ['todos']`} language="jsx" />
            <p className="note">
              💡 Use descriptive keys like <code>['todos']</code>, <code>['user', userId]</code>, etc.
            </p>
          </div>

          <div className="step-item">
            <h4>Step 3: Define queryFn</h4>
            <p>The queryFn is an async function that fetches your data:</p>
            <CodeBlock code={`queryFn: async () => {
  const response = await fetch('https://api.example.com/todos')
  if (!response.ok) throw new Error('Failed to fetch')
  return response.json()
}`} language="jsx" />
          </div>

          <div className="step-item">
            <h4>Step 4: Handle States</h4>
            <p>useQuery returns loading, error, and data states automatically:</p>
            <CodeBlock code={`const { data, isLoading, error } = useQuery({...})

if (isLoading) return <div>Loading...</div>
if (error) return <div>Error: {error.message}</div>
// Use data when ready`} language="jsx" />
          </div>
        </div>

        <h3>Complete Example</h3>
        <CodeBlock code={firstQueryCode} language="jsx" />
      </section>

      <section className="section">
        <h2>Key Concepts Explained</h2>
        <div className="info-box">
          <h4>Query Key</h4>
          <p>
            A unique identifier for your query. Used for caching and invalidation. 
            Can be a string or array: <code>['todos']</code>, <code>['user', 123]</code>
          </p>
        </div>
        <div className="info-box">
          <h4>Query Function</h4>
          <p>
            An async function that returns a Promise. This is where you fetch your data. 
            Must throw an error on failure for proper error handling.
          </p>
        </div>
        <div className="info-box">
          <h4>Query States</h4>
          <ul>
            <li><strong>isLoading</strong>: True on first fetch (no cached data)</li>
            <li><strong>isFetching</strong>: True whenever fetching (including background refetch)</li>
            <li><strong>error</strong>: Error object if query failed</li>
            <li><strong>data</strong>: The fetched data (undefined until loaded)</li>
            <li><strong>isSuccess</strong>: True when query succeeded</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>Common Mistakes to Avoid</h2>
        <div className="warning-box">
          <h4>⚠️ Don't forget optional chaining</h4>
          <CodeBlock code={`// ❌ Wrong - data might be undefined
{data.map(item => ...)}

// ✅ Correct - use optional chaining
{data?.map(item => ...)}`} language="jsx" />
        </div>
        <div className="warning-box">
          <h4>⚠️ Always throw errors in queryFn</h4>
          <CodeBlock code={`// ❌ Wrong - TanStack Query won't know it failed
queryFn: async () => {
  const res = await fetch('/api/data')
  if (!res.ok) return null // Don't do this!
  return res.json()
}

// ✅ Correct - throw on error
queryFn: async () => {
  const res = await fetch('/api/data')
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
}`} language="jsx" />
        </div>
      </section>

      <section className="section">
        <h2>Next Steps</h2>
        <p>
          Now that you understand the basics, move on to <a href="/queries">Queries</a> to 
          learn about advanced query patterns, conditional queries, and more!
        </p>
      </section>
    </div>
  )
}
