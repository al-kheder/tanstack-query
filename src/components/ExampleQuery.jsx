import { useQuery } from '@tanstack/react-query'

export default function ExampleQuery() {
  const { data, isLoading, error, isFetching } = useQuery({
    queryKey: ['example-posts'],
    queryFn: async () => {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      if (!response.ok) {
        throw new Error('Failed to fetch posts')
      }
      return response.json()
    },
  })

  return (
    <div className="example-box">
      <h3>Live Example: Fetching Posts</h3>
      {isLoading && <div className="status">Loading posts...</div>}
      {isFetching && !isLoading && <div className="status">Refetching...</div>}
      {error && <div className="error">Error: {error.message}</div>}
      {data && (
        <div className="posts-list">
          {data.map((post) => (
            <div key={post.id} className="post-item">
              <h4>{post.title}</h4>
              <p>{post.body.substring(0, 100)}...</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}


