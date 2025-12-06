import CodeBlock from '../components/CodeBlock'
import ExampleMutation from '../components/ExampleMutation'

export default function Mutations() {
  const problemCode = `// ❌ PROBLEM: Manual mutation handling
function CreatePost() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (data) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        body: JSON.stringify(data)
      })
      if (!res.ok) throw new Error('Failed')
      // Now what? Update local state? Refetch?
      // What if multiple components need this data?
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
}`

  const solutionCode = `// ✅ SOLUTION: TanStack Query Mutations
import { useMutation, useQueryClient } from '@tanstack/react-query'

function CreatePost() {
  const queryClient = useQueryClient()
  
  const mutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    }
  })

  const handleSubmit = (data) => {
    mutation.mutate(data) // That's it!
  }
}`

  const beginnerBasicCode = `// BEGINNER: Basic Mutation
import { useMutation } from '@tanstack/react-query'

function CreatePost() {
  const mutation = useMutation({
    mutationFn: async (newPost) => {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPost)
      })
      if (!response.ok) throw new Error('Failed to create')
      return response.json()
    }
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    mutation.mutate({
      title: 'New Post',
      body: 'Content'
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <button disabled={mutation.isPending}>
        {mutation.isPending ? 'Creating...' : 'Create'}
      </button>
      {mutation.isError && <div>Error: {mutation.error.message}</div>}
      {mutation.isSuccess && <div>Success!</div>}
    </form>
  )
}`

  const stepByStepCode = `// Step-by-Step: Building a Mutation

// Step 1: Import useMutation
import { useMutation } from '@tanstack/react-query'

// Step 2: Define mutation function
const createPost = async (newPost) => {
  const response = await fetch('/api/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newPost)
  })
  if (!response.ok) throw new Error('Failed')
  return response.json()
}

// Step 3: Use the hook
function CreatePost() {
  const mutation = useMutation({
    mutationFn: createPost // Step 3a: Provide function
  })

  // Step 4: Call mutate
  const handleSubmit = (data) => {
    mutation.mutate(data) // Step 4a: Pass variables
  }

  // Step 5: Handle states
  if (mutation.isPending) return <div>Creating...</div>
  if (mutation.isError) return <div>Error!</div>
  if (mutation.isSuccess) return <div>Created!</div>
  
  return <form onSubmit={handleSubmit}>...</form>
}`

  const intermediateInvalidationCode = `// INTERMEDIATE: Cache Invalidation
import { useMutation, useQueryClient } from '@tanstack/react-query'

function CreatePost() {
  const queryClient = useQueryClient()
  
  const mutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      // Invalidate and refetch posts
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    }
  })

  // ...
}`

  const intermediateUpdateCacheCode = `// INTERMEDIATE: Direct Cache Updates
function CreatePost() {
  const queryClient = useQueryClient()
  
  const mutation = useMutation({
    mutationFn: createPost,
    onSuccess: (newPost) => {
      // Update cache directly (no refetch needed)
      queryClient.setQueryData(['posts'], (old) => [
        ...old,
        newPost
      ])
    }
  })

  // ...
}`

  const advancedOptimisticCode = `// ADVANCED: Optimistic Updates
function CreatePost() {
  const queryClient = useQueryClient()
  
  const mutation = useMutation({
    mutationFn: createPost,
    
    // Step 1: Optimistically update UI
    onMutate: async (newPost) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['posts'] })
      
      // Snapshot current data
      const previousPosts = queryClient.getQueryData(['posts'])
      
      // Optimistically add new post
      queryClient.setQueryData(['posts'], (old) => [
        ...old,
        { ...newPost, id: Date.now() } // Temporary ID
      ])
      
      return { previousPosts } // Return for rollback
    },
    
    // Step 2: Rollback on error
    onError: (err, newPost, context) => {
      queryClient.setQueryData(['posts'], context.previousPosts)
    },
    
    // Step 3: Refetch or update on success
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    }
  })

  // UI updates instantly, then syncs with server
}`

  const advancedCustomHookCode = `// ADVANCED: Custom Mutation Hook
// hooks/useCreatePost.js
export function useCreatePost() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    }
  })
}

// Component
function CreatePost() {
  const createPost = useCreatePost()
  
  const handleSubmit = (data) => {
    createPost.mutate(data)
  }
  
  // Clean and reusable!
}`

  const mutationStatesCode = `// Understanding Mutation States
const mutation = useMutation({ mutationFn: createPost })

// States available:
mutation.isPending   // Mutation is in progress
mutation.isError     // Mutation failed
mutation.isSuccess   // Mutation succeeded
mutation.isIdle      // Mutation hasn't run yet

// Data
mutation.data        // Response from successful mutation
mutation.error       // Error object if failed

// Methods
mutation.mutate(variables)      // Execute mutation
mutation.mutateAsync(variables) // Execute and return promise
mutation.reset()                // Reset mutation state`

  const callbacksCode = `// Mutation Lifecycle Callbacks
const mutation = useMutation({
  mutationFn: createPost,
  
  // Called before mutation runs
  onMutate: async (variables) => {
    // Prepare UI, cancel queries, etc.
  },
  
  // Called on success
  onSuccess: (data, variables, context) => {
    // data: response from mutationFn
    // variables: what you passed to mutate()
    // context: return value from onMutate
  },
  
  // Called on error
  onError: (error, variables, context) => {
    // Rollback, show error, etc.
  },
  
  // Called after success OR error
  onSettled: (data, error, variables, context) => {
    // Cleanup, refetch, etc.
  }
})`

  return (
    <div className="page">
      <div className="difficulty-badge intermediate">Intermediate → Advanced</div>
      <h1>Mutations</h1>
      
      <section className="section">
        <h2>What Problems Do Mutations Solve?</h2>
        <div className="problem-explanation">
          <h3>The Problem</h3>
          <CodeBlock code={problemCode} language="jsx" />
          <p className="note">
            ❌ Manual state management, unclear cache updates, duplicate logic across components
          </p>
          <h3>The Solution</h3>
          <CodeBlock code={solutionCode} language="jsx" />
          <div className="benefits-box">
            <h4>What You Get:</h4>
            <ul>
              <li>✅ Automatic loading/error states</li>
              <li>✅ Easy cache invalidation</li>
              <li>✅ Optimistic updates support</li>
              <li>✅ Consistent mutation handling</li>
              <li>✅ Lifecycle callbacks</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Beginner Level: Basic Mutations</h2>
        
        <div className="step">
          <div className="step-number">1</div>
          <div className="step-content">
            <h3>Basic Mutation Structure</h3>
            <CodeBlock code={beginnerBasicCode} language="jsx" />
          </div>
        </div>

        <div className="step">
          <div className="step-number">2</div>
          <div className="step-content">
            <h3>Step-by-Step Implementation</h3>
            <CodeBlock code={stepByStepCode} language="jsx" />
          </div>
        </div>

        <div className="step">
          <div className="step-number">3</div>
          <div className="step-content">
            <h3>Understanding Mutation States</h3>
            <CodeBlock code={mutationStatesCode} language="jsx" />
            <div className="info-box">
              <h4>State Flow:</h4>
              <ol>
                <li><strong>isIdle</strong>: Initial state, mutation hasn't run</li>
                <li><strong>isPending</strong>: Mutation is executing</li>
                <li><strong>isSuccess</strong> or <strong>isError</strong>: Mutation completed</li>
                <li>Call <code>reset()</code> to return to idle state</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Intermediate Level: Cache Management</h2>
        
        <div className="pattern-card">
          <h3>Pattern 1: Cache Invalidation</h3>
          <p>After creating/updating data, invalidate related queries to refetch:</p>
          <CodeBlock code={intermediateInvalidationCode} language="jsx" />
          <div className="info-box">
            <h4>When to Use:</h4>
            <ul>
              <li>When you need fresh data from server</li>
              <li>When server might return different data</li>
              <li>When you're not sure what changed</li>
            </ul>
          </div>
        </div>

        <div className="pattern-card">
          <h3>Pattern 2: Direct Cache Updates</h3>
          <p>Update cache directly without refetching (faster, but requires knowing the data structure):</p>
          <CodeBlock code={intermediateUpdateCacheCode} language="jsx" />
          <div className="info-box">
            <h4>When to Use:</h4>
            <ul>
              <li>When you know exactly what changed</li>
              <li>When you want instant UI updates</li>
              <li>When server response matches your update</li>
            </ul>
          </div>
        </div>

        <div className="pattern-card">
          <h3>Pattern 3: Mutation Callbacks</h3>
          <p>Use lifecycle callbacks for different scenarios:</p>
          <CodeBlock code={callbacksCode} language="jsx" />
          <div className="info-box">
            <h4>Callback Use Cases:</h4>
            <ul>
              <li><strong>onMutate</strong>: Cancel queries, prepare UI</li>
              <li><strong>onSuccess</strong>: Invalidate cache, show success message</li>
              <li><strong>onError</strong>: Rollback changes, show error</li>
              <li><strong>onSettled</strong>: Cleanup, always runs</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Advanced Level: Optimistic Updates</h2>
        
        <div className="pattern-card advanced">
          <h3>What Are Optimistic Updates?</h3>
          <p>
            Update the UI immediately before the server responds, making your app feel instant. 
            If the mutation fails, rollback the changes.
          </p>
          
          <div className="comparison">
            <div className="comparison-item">
              <h4>❌ Without Optimistic Updates</h4>
              <ol>
                <li>User clicks "Like"</li>
                <li>Loading spinner shows</li>
                <li>Wait for server response...</li>
                <li>Update UI</li>
                <li><strong>Feels slow</strong></li>
              </ol>
            </div>
            <div className="comparison-item">
              <h4>✅ With Optimistic Updates</h4>
              <ol>
                <li>User clicks "Like"</li>
                <li>UI updates instantly</li>
                <li>Request sent in background</li>
                <li>If fails, rollback</li>
                <li><strong>Feels instant!</strong></li>
              </ol>
            </div>
          </div>
        </div>

        <div className="pattern-card advanced">
          <h3>Step-by-Step: Implementing Optimistic Updates</h3>
          <CodeBlock code={advancedOptimisticCode} language="jsx" />
          
          <div className="step-by-step">
            <div className="step-item">
              <h4>Step 1: onMutate - Optimistic Update</h4>
              <ul>
                <li>Cancel any outgoing queries to prevent race conditions</li>
                <li>Save current data (snapshot) for potential rollback</li>
                <li>Update cache optimistically</li>
                <li>Return context for error handling</li>
              </ul>
            </div>
            <div className="step-item">
              <h4>Step 2: onError - Rollback</h4>
              <ul>
                <li>If mutation fails, restore previous data</li>
                <li>Use context from onMutate</li>
                <li>Show error message to user</li>
              </ul>
            </div>
            <div className="step-item">
              <h4>Step 3: onSettled - Sync</h4>
              <ul>
                <li>Always runs (success or error)</li>
                <li>Invalidate queries to sync with server</li>
                <li>Ensures UI matches server state</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Advanced Level: Custom Mutation Hooks</h2>
        <p>Create reusable mutation logic:</p>
        <CodeBlock code={advancedCustomHookCode} language="jsx" />
        <div className="benefits-box">
          <h4>Benefits:</h4>
          <ul>
            <li>✅ Reusable across components</li>
            <li>✅ Centralized mutation logic</li>
            <li>✅ Easier testing</li>
            <li>✅ Better code organization</li>
            <li>✅ Consistent error handling</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>Common Mutation Patterns</h2>
        
        <div className="pattern-card">
          <h3>Create Pattern</h3>
          <CodeBlock code={`// Create new resource
const createMutation = useMutation({
  mutationFn: createPost,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['posts'] })
  }
})`} language="jsx" />
        </div>

        <div className="pattern-card">
          <h3>Update Pattern</h3>
          <CodeBlock code={`// Update existing resource
const updateMutation = useMutation({
  mutationFn: updatePost,
  onSuccess: (updatedPost) => {
    // Update cache directly
    queryClient.setQueryData(['post', updatedPost.id], updatedPost)
    // Invalidate list
    queryClient.invalidateQueries({ queryKey: ['posts'] })
  }
})`} language="jsx" />
        </div>

        <div className="pattern-card">
          <h3>Delete Pattern</h3>
          <CodeBlock code={`// Delete resource
const deleteMutation = useMutation({
  mutationFn: deletePost,
  onSuccess: () => {
    // Remove from cache
    queryClient.removeQueries({ queryKey: ['post', postId] })
    // Invalidate list
    queryClient.invalidateQueries({ queryKey: ['posts'] })
  }
})`} language="jsx" />
        </div>
      </section>

      <section className="section">
        <h2>Try It Out</h2>
        <p>Here's a live example of creating a post:</p>
        <ExampleMutation />
      </section>

      <section className="section">
        <h2>Best Practices</h2>
        <div className="best-practices">
          <div className="practice-item">
            <h4>✅ Always Handle Errors</h4>
            <p>Use onError callback or check isError state</p>
          </div>
          <div className="practice-item">
            <h4>✅ Invalidate Related Queries</h4>
            <p>After mutations, invalidate queries that might be affected</p>
          </div>
          <div className="practice-item">
            <h4>✅ Use Optimistic Updates for Better UX</h4>
            <p>Make your app feel instant, but always have rollback logic</p>
          </div>
          <div className="practice-item">
            <h4>✅ Create Custom Hooks</h4>
            <p>Reuse mutation logic across components</p>
          </div>
          <div className="practice-item">
            <h4>✅ Provide User Feedback</h4>
            <p>Show loading states, success messages, and errors</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Next Steps</h2>
        <p>
          Learn about <a href="/caching">Caching</a> to understand how TanStack 
          Query manages your data and how mutations interact with the cache.
        </p>
      </section>
    </div>
  )
}
