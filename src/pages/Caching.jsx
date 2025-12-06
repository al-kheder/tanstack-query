import CodeBlock from '../components/CodeBlock'

export default function Caching() {
  const problemCode = `// ❌ PROBLEM: Without caching
function PostList() {
  const [posts, setPosts] = useState([])
  
  useEffect(() => {
    fetch('/api/posts').then(res => res.json()).then(setPosts)
  }, []) // Refetches every time component mounts!
  
  return <div>{/* render */}</div>
}

// User navigates away and back = another API call
// Multiple components need same data = duplicate calls
// No way to share data between components`

  const solutionCode = `// ✅ SOLUTION: Automatic caching
function PostList() {
  const { data: posts } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts
  })
  
  // Data is cached automatically
  // Same queryKey = shared cache
  // No duplicate requests
}`

  const cacheLifecycleCode = `// Understanding Cache Lifecycle

// 1. FRESH: Data is considered up-to-date
const { data } = useQuery({
  queryKey: ['posts'],
  queryFn: fetchPosts,
  staleTime: 5 * 60 * 1000 // Fresh for 5 minutes
})
// During this time, no automatic refetch

// 2. STALE: Data might be outdated
// After staleTime expires, data becomes stale
// Will refetch on: mount, window focus, network reconnect

// 3. INACTIVE: No components using the query
// Query is inactive but still in cache

// 4. DELETED: Removed after gcTime (garbage collection time)
// Default: 5 minutes after becoming inactive`

  const staleTimeBeginnerCode = `// BEGINNER: Understanding staleTime
const { data } = useQuery({
  queryKey: ['posts'],
  queryFn: fetchPosts,
  staleTime: 5 * 60 * 1000 // 5 minutes
})

// What this means:
// - Data is "fresh" for 5 minutes
// - Won't refetch automatically during this time
// - After 5 minutes, data becomes "stale"
// - Stale data will refetch on mount/focus`

  const staleTimeAdvancedCode = `// ADVANCED: Different staleTime strategies

// Strategy 1: Never stale (static data)
const { data } = useQuery({
  queryKey: ['config'],
  queryFn: fetchConfig,
  staleTime: Infinity // Never refetch automatically
})

// Strategy 2: Short staleTime (real-time data)
const { data } = useQuery({
  queryKey: ['notifications'],
  queryFn: fetchNotifications,
  staleTime: 0 // Always refetch (default)
})

// Strategy 3: Medium staleTime (semi-static data)
const { data } = useQuery({
  queryKey: ['user-profile'],
  queryFn: fetchUserProfile,
  staleTime: 10 * 60 * 1000 // 10 minutes
})`

  const gcTimeCode = `// Understanding gcTime (garbage collection time)
// Note: In v5, cacheTime was renamed to gcTime

const { data } = useQuery({
  queryKey: ['posts'],
  queryFn: fetchPosts,
  gcTime: 10 * 60 * 1000 // 10 minutes
})

// Timeline:
// 1. Component mounts → Query runs → Data cached
// 2. Component unmounts → Query becomes inactive
// 3. After 10 minutes → Cache deleted (garbage collected)
// 4. If component remounts before 10 min → Uses cached data (fast!)
// 5. If component remounts after 10 min → Refetches`

  const invalidateStepByStepCode = `// Step-by-Step: Cache Invalidation

// Step 1: Get queryClient
import { useQueryClient } from '@tanstack/react-query'
const queryClient = useQueryClient()

// Step 2: Invalidate queries
queryClient.invalidateQueries({ queryKey: ['posts'] })

// What happens:
// 1. All queries matching ['posts'] are marked stale
// 2. Active queries refetch immediately
// 3. Inactive queries refetch when they become active

// Step 3: Invalidate specific query
queryClient.invalidateQueries({ 
  queryKey: ['post', postId] 
})

// Step 4: Invalidate with filters
queryClient.invalidateQueries({
  queryKey: ['posts'],
  predicate: (query) => query.state.data.status === 'draft'
})`

  const refetchCode = `// Refetching Queries

// Method 1: Invalidate (marks stale + refetches active)
queryClient.invalidateQueries({ queryKey: ['posts'] })

// Method 2: Direct refetch (forces refetch even if fresh)
queryClient.refetchQueries({ queryKey: ['posts'] })

// Method 3: Refetch from component
const { refetch } = useQuery({
  queryKey: ['posts'],
  queryFn: fetchPosts
})

// Later...
refetch() // Manually trigger refetch`

  const setQueryDataCode = `// Updating Cache Directly

// Pattern 1: Replace entire data
queryClient.setQueryData(['posts'], newPostsArray)

// Pattern 2: Update with function (recommended)
queryClient.setQueryData(['posts'], (old) => {
  if (!old) return [newPost]
  return [...old, newPost]
})

// Pattern 3: Update nested data
queryClient.setQueryData(['post', postId], (old) => ({
  ...old,
  title: 'Updated Title'
}))

// Pattern 4: Conditional update
queryClient.setQueryData(['posts'], (old) => {
  return old?.map(post => 
    post.id === updatedPost.id ? updatedPost : post
  )
})`

  const removeQueriesCode = `// Removing Queries from Cache

// Remove specific query
queryClient.removeQueries({ queryKey: ['post', postId] })

// Remove all queries matching pattern
queryClient.removeQueries({ queryKey: ['posts'] })

// Remove with predicate
queryClient.removeQueries({
  predicate: (query) => 
    query.queryKey[0] === 'posts' && 
    query.state.data.status === 'draft'
})`

  const advancedCachePatternsCode = `// ADVANCED: Cache Patterns

// Pattern 1: Prefetching
function PostLink({ postId }) {
  const queryClient = useQueryClient()
  
  const handleMouseEnter = () => {
    // Prefetch on hover
    queryClient.prefetchQuery({
      queryKey: ['post', postId],
      queryFn: () => fetchPost(postId)
    })
  }
  
  return <a onMouseEnter={handleMouseEnter}>...</a>
}

// Pattern 2: Cache synchronization
function UpdatePost() {
  const queryClient = useQueryClient()
  
  const mutation = useMutation({
    mutationFn: updatePost,
    onSuccess: (updatedPost) => {
      // Update list cache
      queryClient.setQueryData(['posts'], (old) =>
        old?.map(post => 
          post.id === updatedPost.id ? updatedPost : post
        )
      )
      // Update detail cache
      queryClient.setQueryData(['post', updatedPost.id], updatedPost)
    }
  })
}

// Pattern 3: Cache reset
function Logout() {
  const queryClient = useQueryClient()
  
  const handleLogout = () => {
    // Clear all cache
    queryClient.clear()
    // Or clear specific
    queryClient.removeQueries()
  }
}`

  const queryKeyHierarchyCode = `// Understanding Query Key Hierarchy

// These are DIFFERENT queries (different cache entries):
['posts']
['posts', { page: 1 }]
['posts', { page: 2 }]

// These MATCH the same query (same cache):
['posts']
['posts', undefined] // undefined values are ignored

// Invalidation patterns:
queryClient.invalidateQueries({ queryKey: ['posts'] })
// Invalidates ALL of these:
// - ['posts']
// - ['posts', { page: 1 }]
// - ['posts', { page: 2 }]
// - ['posts', userId]

// To invalidate specific:
queryClient.invalidateQueries({ 
  queryKey: ['posts', { page: 1 }] 
})
// Only invalidates exact match`

  return (
    <div className="page">
      <div className="difficulty-badge advanced">Intermediate → Advanced</div>
      <h1>Caching</h1>
      
      <section className="section">
        <h2>What Problems Does Caching Solve?</h2>
        <div className="problem-explanation">
          <h3>The Problem</h3>
          <CodeBlock code={problemCode} language="jsx" />
          <p className="note">
            ❌ Unnecessary API calls, slow navigation, duplicate requests, no data sharing
          </p>
          <h3>The Solution</h3>
          <CodeBlock code={solutionCode} language="jsx" />
          <div className="benefits-box">
            <h4>What Caching Provides:</h4>
            <ul>
              <li>✅ Instant data on navigation (no loading)</li>
              <li>✅ Shared cache across components</li>
              <li>✅ Automatic request deduplication</li>
              <li>✅ Background refetching for fresh data</li>
              <li>✅ Configurable cache lifetime</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Understanding Cache Lifecycle</h2>
        <p>Every query goes through these states:</p>
        <CodeBlock code={cacheLifecycleCode} language="jsx" />
        
        <div className="lifecycle-diagram">
          <div className="lifecycle-step">
            <div className="step-icon">🆕</div>
            <h4>Fresh</h4>
            <p>Data is up-to-date. No refetch needed.</p>
          </div>
          <div className="lifecycle-arrow">→</div>
          <div className="lifecycle-step">
            <div className="step-icon">⏰</div>
            <h4>Stale</h4>
            <p>Data might be outdated. Will refetch on mount/focus.</p>
          </div>
          <div className="lifecycle-arrow">→</div>
          <div className="lifecycle-step">
            <div className="step-icon">💤</div>
            <h4>Inactive</h4>
            <p>No components using it. Still in cache.</p>
          </div>
          <div className="lifecycle-arrow">→</div>
          <div className="lifecycle-step">
            <div className="step-icon">🗑️</div>
            <h4>Deleted</h4>
            <p>Removed after gcTime. Cache cleared.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Beginner Level: staleTime</h2>
        
        <div className="step">
          <div className="step-number">1</div>
          <div className="step-content">
            <h3>What is staleTime?</h3>
            <p>
              <code>staleTime</code> determines how long data is considered "fresh". 
              Fresh data won't refetch automatically.
            </p>
            <CodeBlock code={staleTimeBeginnerCode} language="jsx" />
          </div>
        </div>

        <div className="step">
          <div className="step-number">2</div>
          <div className="step-content">
            <h3>Default Behavior</h3>
            <div className="info-box">
              <p>
                <strong>Default staleTime: 0</strong> - Data is immediately stale, 
                meaning it will refetch on mount and window focus.
              </p>
              <p>
                This is good for real-time data but can cause unnecessary requests 
                for static or semi-static data.
              </p>
            </div>
          </div>
        </div>

        <div className="step">
          <div className="step-number">3</div>
          <div className="step-content">
            <h3>When to Adjust staleTime</h3>
            <ul className="best-practices">
              <li><strong>Static data</strong> (config, constants): <code>staleTime: Infinity</code></li>
              <li><strong>User profile</strong>: <code>staleTime: 5-10 minutes</code></li>
              <li><strong>Real-time data</strong> (notifications): <code>staleTime: 0</code></li>
              <li><strong>List data</strong>: <code>staleTime: 1-5 minutes</code></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Intermediate Level: gcTime (Garbage Collection)</h2>
        
        <div className="step">
          <div className="step-number">1</div>
          <div className="step-content">
            <h3>What is gcTime?</h3>
            <p>
              <code>gcTime</code> (formerly <code>cacheTime</code> in v4) determines 
              how long unused data stays in cache before being garbage collected.
            </p>
            <CodeBlock code={gcTimeCode} language="jsx" />
          </div>
        </div>

        <div className="step">
          <div className="step-number">2</div>
          <div className="step-content">
            <h3>Key Difference: staleTime vs gcTime</h3>
            <div className="comparison">
              <div className="comparison-item">
                <h4>staleTime</h4>
                <p>How long data is considered fresh</p>
                <p>Affects when data refetches</p>
                <p>Default: 0 (immediately stale)</p>
              </div>
              <div className="comparison-item">
                <h4>gcTime</h4>
                <p>How long unused data stays in cache</p>
                <p>Affects when cache is cleared</p>
                <p>Default: 5 minutes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Advanced Level: staleTime Strategies</h2>
        <CodeBlock code={staleTimeAdvancedCode} language="jsx" />
      </section>

      <section className="section">
        <h2>Cache Management: Invalidation</h2>
        
        <div className="step">
          <div className="step-number">1</div>
          <div className="step-content">
            <h3>Step-by-Step: Invalidating Queries</h3>
            <CodeBlock code={invalidateStepByStepCode} language="jsx" />
          </div>
        </div>

        <div className="step">
          <div className="step-number">2</div>
          <div className="step-content">
            <h3>Understanding Query Key Matching</h3>
            <CodeBlock code={queryKeyHierarchyCode} language="jsx" />
            <p className="note">
              💡 Query keys use prefix matching. Invalidating <code>['posts']</code> 
              invalidates all queries starting with <code>['posts']</code>.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Cache Management: Refetching</h2>
        <CodeBlock code={refetchCode} language="jsx" />
        <div className="info-box">
          <h4>invalidateQueries vs refetchQueries:</h4>
          <ul>
            <li><strong>invalidateQueries</strong>: Marks as stale, refetches active queries</li>
            <li><strong>refetchQueries</strong>: Forces refetch even if data is fresh</li>
            <li>Use <code>invalidateQueries</code> after mutations</li>
            <li>Use <code>refetchQueries</code> for manual refresh buttons</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>Cache Management: Direct Updates</h2>
        <CodeBlock code={setQueryDataCode} language="jsx" />
        <div className="info-box">
          <h4>When to Use setQueryData:</h4>
          <ul>
            <li>✅ After mutations when you know the exact data structure</li>
            <li>✅ For optimistic updates</li>
            <li>✅ When server response matches your update</li>
            <li>❌ Don't use when you're unsure about data structure</li>
            <li>❌ Don't use when server might return different data</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>Cache Management: Removing Queries</h2>
        <CodeBlock code={removeQueriesCode} language="jsx" />
        <p className="note">
          💡 Use <code>removeQueries</code> when you want to completely clear cache 
          (e.g., on logout, after deleting a resource).
        </p>
      </section>

      <section className="section">
        <h2>Advanced Patterns</h2>
        <CodeBlock code={advancedCachePatternsCode} language="jsx" />
        
        <div className="pattern-card advanced">
          <h3>Pattern 1: Prefetching</h3>
          <p>
            Load data before user needs it. Great for improving perceived performance 
            (e.g., prefetch on hover).
          </p>
        </div>

        <div className="pattern-card advanced">
          <h3>Pattern 2: Cache Synchronization</h3>
          <p>
            Keep multiple cache entries in sync. When updating one, update related entries 
            (e.g., update both list and detail views).
          </p>
        </div>

        <div className="pattern-card advanced">
          <h3>Pattern 3: Cache Reset</h3>
          <p>
            Clear cache on logout or major state changes. Ensures fresh data on next login.
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Best Practices</h2>
        <div className="best-practices">
          <div className="practice-item">
            <h4>✅ Use Descriptive Query Keys</h4>
            <p>Makes invalidation easier and more predictable</p>
          </div>
          <div className="practice-item">
            <h4>✅ Set Appropriate staleTime</h4>
            <p>Balance between freshness and performance</p>
          </div>
          <div className="practice-item">
            <h4>✅ Invalidate After Mutations</h4>
            <p>Keep cache in sync with server state</p>
          </div>
          <div className="practice-item">
            <h4>✅ Use setQueryData for Known Updates</h4>
            <p>Faster than refetching when you know the data structure</p>
          </div>
          <div className="practice-item">
            <h4>✅ Prefetch Critical Data</h4>
            <p>Improve perceived performance</p>
          </div>
          <div className="practice-item">
            <h4>✅ Clear Cache on Logout</h4>
            <p>Prevent data leakage between users</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Common Mistakes</h2>
        <div className="warning-box">
          <h4>⚠️ Forgetting to Invalidate</h4>
          <p>After mutations, always invalidate related queries to keep cache fresh.</p>
        </div>
        <div className="warning-box">
          <h4>⚠️ Too Short staleTime</h4>
          <p>Setting staleTime too low causes unnecessary refetches. Consider your data update frequency.</p>
        </div>
        <div className="warning-box">
          <h4>⚠️ Incorrect Query Key Matching</h4>
          <p>Understand how query key matching works to avoid invalidating wrong queries.</p>
        </div>
      </section>
    </div>
  )
}
