import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export default function ExampleMutation() {
  const queryClient = useQueryClient()
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const mutation = useMutation({
    mutationFn: async (newPost) => {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newPost),
      })
      if (!response.ok) {
        throw new Error('Failed to create post')
      }
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['example-posts'] })
      setTitle('')
      setBody('')
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    mutation.mutate({
      title,
      body,
      userId: 1,
    })
  }

  return (
    <div className="example-box">
      <h3>Live Example: Creating a Post</h3>
      <form onSubmit={handleSubmit} className="mutation-form">
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            disabled={mutation.isPending}
          />
        </div>
        <div className="form-group">
          <label htmlFor="body">Body:</label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            disabled={mutation.isPending}
            rows="4"
          />
        </div>
        <button
          type="submit"
          disabled={mutation.isPending}
          className="submit-button"
        >
          {mutation.isPending ? 'Creating...' : 'Create Post'}
        </button>
        {mutation.isError && (
          <div className="error">Error: {mutation.error.message}</div>
        )}
        {mutation.isSuccess && (
          <div className="success">Post created successfully! (Check console for response)</div>
        )}
      </form>
    </div>
  )
}


