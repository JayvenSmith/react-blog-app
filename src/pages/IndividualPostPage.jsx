import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'

function IndividualPostPage() {
  const { id } = useParams()

  const [post, setPost] = useState(null)
  const [user, setUser] = useState(null)
  const [comments, setComments] = useState([])

  const [name, setName] = useState('')
  const [text, setText] = useState('')

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then(data => {
        setPost(data)

        return fetch(`https://jsonplaceholder.typicode.com/users/${data.userId}`)
      })
      .then(res => res.json())
      .then(userData => setUser(userData))
      .catch(err => console.error(err))
  }, [id])

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
      .then(res => res.json())
      .then(data => setComments(data))
      .catch(err => console.error(err))
  }, [id])

  const handleSubmit = () => {
    if (!name || !text) return

    const newComment = {
      name: name,
      body: text
    }

    fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`, {
      method: 'POST',
      body: JSON.stringify(newComment),
      headers: {
        'Content-type': 'application/json'
      }
    })
      .then(res => res.json())
      .then(data => {
        setComments([...comments, data])
        setName('')
        setText('')
      })
  }

  if (!post) return <p>Loading...</p>

  return (
    <div className="container">
      <h1>{post.title}</h1>
      <p>{post.body}</p>

      {user && (
        <div>
          <p><strong>Author:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      )}

      <h3>Comments</h3>

      {comments.length === 0 ? (
        <p>No comments yet. Be the first to comment!</p>
      ) : (
        comments.map(c => (
          <div key={c.id} className="post">
            <strong>{c.name}</strong>
            <p>{c.body}</p>
          </div>
        ))
      )}

      <h3>Add Comment</h3>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Comment"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default IndividualPostPage