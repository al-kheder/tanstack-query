import CodeBlock from '../components/CodeBlock'
import ExampleQuery from '../components/ExampleQuery'

export default function Queries() {
  const beginnerBasicCode = `// BEGINNER: Basic Query
import { useQuery } from '@tanstack/react-query'

function Posts() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      const res = await fetch('https://api.example.com/posts')
      return res.json()
    }
  })

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error!</div>
  
  return <div>{/* render posts */}</div>
}`

  const beginnerProblemCode = `// ❌ PROBLEM: What if you need the same data in multiple components?
function PostList() {
  const [posts, setPosts] = useState([])
  useEffect(() => {
    fetch('/api/posts').then(res => res.json()).then(setPosts)
  }, [])
  // ...
}

function PostCount() {
  const [posts, setPosts] = useState([])
  useEffect(() => {
    fetch('/api/posts').then(res => res.json()).then(setPosts) // Duplicate request!
  }, [])
  // ...
}`

  const beginnerSolutionCode = `// ✅ SOLUTION: TanStack Query deduplicates automatically
function PostList() {
  const { data: posts } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts
  })
  // ...
}

function PostCount() {
  const { data: posts } = useQuery({
    queryKey: ['posts'], // Same key = shared cache!
    queryFn: fetchPosts
  })
  // Only one request is made!
}`

  const intermediateParamsCode = `// INTERMEDIATE: Queries with Parameters
function Post({ postId }) {
  const { data, isLoading } = useQuery({
    queryKey: ['post', postId], // Include parameter in key
    queryFn: () => fetchPost(postId),
    enabled: !!postId // Only run if postId exists
  })
  
  // ...
}`

  const intermediateConditionalCode = `// INTERMEDIATE: Conditional Queries
function UserProfile({ userId, shouldFetch }) {
  const { data } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => fetchUser(userId),
    enabled: shouldFetch && !!userId // Control when query runs
  })
  
  // Query won't run until enabled is true
}`

  const intermediateDependentCode = `// INTERMEDIATE: Dependent Queries
function UserPosts({ userId }) {
  // First query
  const { data: user } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => fetchUser(userId)
  })

  // Second query depends on first
  const { data: posts } = useQuery({
    queryKey: ['posts', userId],
    queryFn: () => fetchUserPosts(userId),
    enabled: !!user // Only run after user is loaded
  })

  if (!user) return <div>Loading user...</div>
  if (!posts) return <div>Loading posts...</div>
  
  return <div>{/* render */}</div>
}`

  const advancedParallelCode = `// ADVANCED: Parallel Queries
function Dashboard() {
  // These run in parallel automatically
  const usersQuery = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers
  })
  
  const postsQuery = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts
  })
  
  const statsQuery = useQuery({
    queryKey: ['stats'],
    queryFn: fetchStats
  })

  // All queries run simultaneously
  const isLoading = usersQuery.isLoading || postsQuery.isLoading || statsQuery.isLoading
  
  // ...
}`

  const advancedCustomHookCode = `// ADVANCED: Custom Query Hook
// hooks/usePost.js
export function usePost(postId) {
  return useQuery({
    queryKey: ['post', postId],
    queryFn: () => fetchPost(postId),
    staleTime: 5 * 60 * 1000, // 5 minutes
    enabled: !!postId
  })
}

// Component
function Post({ postId }) {
  const { data: post, isLoading } = usePost(postId)
  // Clean and reusable!
}`

  const queryKeyPatternsCode = `// Query Key Patterns

// Simple
queryKey: ['posts']

// With ID
queryKey: ['post', postId]

// With filters
queryKey: ['posts', { status: 'published', page: 1 }]

// Nested
queryKey: ['users', userId, 'posts']

// Complex
queryKey: ['users', userId, 'posts', { 
  status: 'published',
  sort: 'date',
  limit: 10 
}]`

  const queryOptionsCode = `// Common Query Options
const { data } = useQuery({
  queryKey: ['posts'],
  queryFn: fetchPosts,
  
  // Caching
  staleTime: 5 * 60 * 1000, // Consider fresh for 5 minutes
  gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes (v5)
  
  // Refetching
  refetchOnWindowFocus: false, // Don't refetch on focus
  refetchOnMount: true, // Refetch when component mounts
  refetchInterval: 30000, // Refetch every 30 seconds
  
  // Error handling
  retry: 3, // Retry 3 times on failure
  retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  
  // Control
  enabled: true, // Enable/disable query
  suspense: false // Use React Suspense
})`

  const stepByStepCode = `// Step-by-Step: Building a Query

// Step 1: Import useQuery
import { useQuery } from '@tanstack/react-query'

// Step 2: Define your fetch function
const fetchPosts = async () => {
  const response = await fetch('https://api.example.com/posts')
  if (!response.ok) throw new Error('Failed to fetch')
  return response.json()
}

// Step 3: Use the hook
function Posts() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['posts'], // Step 3a: Define key
    queryFn: fetchPosts   // Step 3b: Define function
  })

  // Step 4: Handle states
  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>
  
  // Step 5: Render data
  return (
    <div>
      {data?.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  )
}`

  return (
    <div className="page">
      <div className="difficulty-badge intermediate">Beginner → Intermediate → Advanced</div>
      <h1>Queries</h1>
      
      <section className="section">
        <h2>What Problems Do Queries Solve?</h2>
        <div className="problem-explanation">
          <h3>Problem 1: Duplicate Requests</h3>
          <CodeBlock code={beginnerProblemCode} language="jsx" />
          <p className="note">
            ❌ Multiple components fetching the same data = wasted requests and slower app
          </p>
          <h3>Solution: Automatic Deduplication</h3>
          <CodeBlock code={beginnerSolutionCode} language="jsx" />
          <p className="note">
            ✅ TanStack Query automatically deduplicates requests with the same queryKey
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Beginner Level: Basic Queries</h2>
        <p>Start with simple data fetching:</p>
        
        <div className="step">
          <div className="step-number">1</div>
          <div className="step-content">
            <h3>Basic Query Structure</h3>
            <CodeBlock code={beginnerBasicCode} language="jsx" />
          </div>
        </div>

        <div className="step">
          <div className="step-number">2</div>
          <div className="step-content">
            <h3>Understanding Query Keys</h3>
            <p>Query keys identify your data in the cache:</p>
            <CodeBlock code={queryKeyPatternsCode} language="jsx" />
            <div className="info-box">
              <h4>Best Practices:</h4>
              <ul>
                <li>Use arrays for hierarchical data: <code>['user', userId]</code></li>
                <li>Include all variables that affect the data</li>
                <li>Keep keys consistent across your app</li>
                <li>Use objects for filters: <code>['posts', {'{'} status: 'published' {'}'}]</code></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="step">
          <div className="step-number">3</div>
          <div className="step-content">
            <h3>Complete Step-by-Step Example</h3>
            <CodeBlock code={stepByStepCode} language="jsx" />
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Intermediate Level: Advanced Query Patterns</h2>
        
        <div className="pattern-card">
          <h3>Pattern 1: Queries with Parameters</h3>
          <p>Fetch data based on component props or state:</p>
          <CodeBlock code={intermediateParamsCode} language="jsx" />
          <div className="info-box">
            <h4>Key Points:</h4>
            <ul>
              <li>Include parameters in queryKey for proper caching</li>
              <li>Use <code>enabled</code> to prevent queries with missing parameters</li>
              <li>Each unique parameter combination gets its own cache entry</li>
            </ul>
          </div>
        </div>

        <div className="pattern-card">
          <h3>Pattern 2: Conditional Queries</h3>
          <p>Control when queries run based on conditions:</p>
          <CodeBlock code={intermediateConditionalCode} language="jsx" />
          <p className="note">
            💡 Use <code>enabled</code> to prevent queries from running until conditions are met
          </p>
        </div>

        <div className="pattern-card">
          <h3>Pattern 3: Dependent Queries</h3>
          <p>Chain queries where one depends on another:</p>
          <CodeBlock code={intermediateDependentCode} language="jsx" />
          <p className="note">
            💡 The second query waits for the first to complete before running
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Advanced Level: Expert Patterns</h2>
        
        <div className="pattern-card advanced">
          <h3>Pattern 1: Parallel Queries</h3>
          <p>Fetch multiple independent data sources simultaneously:</p>
          <CodeBlock code={advancedParallelCode} language="jsx" />
          <div className="info-box">
            <h4>Performance Tip:</h4>
            <p>
              TanStack Query runs independent queries in parallel automatically. 
              This is faster than sequential fetching!
            </p>
          </div>
        </div>

        <div className="pattern-card advanced">
          <h3>Pattern 2: Custom Query Hooks</h3>
          <p>Create reusable query logic:</p>
          <CodeBlock code={advancedCustomHookCode} language="jsx" />
          <div className="benefits-box">
            <h4>Benefits:</h4>
            <ul>
              <li>✅ Reusable across components</li>
              <li>✅ Centralized query configuration</li>
              <li>✅ Easier testing</li>
              <li>✅ Better code organization</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Query Options Explained</h2>
        <p>Fine-tune query behavior with options:</p>
        <CodeBlock code={queryOptionsCode} language="jsx" />
        
        <div className="options-grid">
          <div className="option-card">
            <h4>staleTime</h4>
            <p>How long data is considered fresh. Fresh data won't refetch automatically.</p>
            <CodeBlock code={`staleTime: 5 * 60 * 1000 // 5 minutes`} language="jsx" />
          </div>
          <div className="option-card">
            <h4>gcTime (cacheTime in v4)</h4>
            <p>How long unused data stays in cache before garbage collection.</p>
            <CodeBlock code={`gcTime: 10 * 60 * 1000 // 10 minutes`} language="jsx" />
          </div>
          <div className="option-card">
            <h4>refetchOnWindowFocus</h4>
            <p>Automatically refetch when window regains focus.</p>
            <CodeBlock code={`refetchOnWindowFocus: false`} language="jsx" />
          </div>
          <div className="option-card">
            <h4>retry</h4>
            <p>Number of retry attempts on failure.</p>
            <CodeBlock code={`retry: 3`} language="jsx" />
          </div>
          <div className="option-card">
            <h4>enabled</h4>
            <p>Conditionally enable/disable the query.</p>
            <CodeBlock code={`enabled: !!userId`} language="jsx" />
          </div>
          <div className="option-card">
            <h4>refetchInterval</h4>
            <p>Automatically refetch at intervals (useful for real-time data).</p>
            <CodeBlock code={`refetchInterval: 30000 // 30 seconds`} language="jsx" />
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Try It Out</h2>
        <p>Here's a live example fetching data from a public API:</p>
        <ExampleQuery />
      </section>

      <section className="section">
        <h2>Common Query States</h2>
        <div className="info-box">
          <h4>Understanding Query States:</h4>
          <ul>
            <li><strong>isLoading</strong>: True only on first fetch (no cached data)</li>
            <li><strong>isFetching</strong>: True whenever fetching (including background refetch)</li>
            <li><strong>isError</strong>: True if query failed</li>
            <li><strong>isSuccess</strong>: True if query succeeded</li>
            <li><strong>isPending</strong>: True if query is in pending state (v5)</li>
            <li><strong>data</strong>: The fetched data (undefined until loaded)</li>
            <li><strong>error</strong>: Error object if query failed</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>Next Steps</h2>
        <p>
          Now that you understand queries, learn about <a href="/mutations">Mutations</a> to 
          update data on the server.
        </p>
      </section>
    </div>
  )
}
