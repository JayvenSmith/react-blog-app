import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function BlogPostsPage() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div className="container">
      <h1>Blog Posts</h1>

      {posts.slice(0, 10).map(post => (
        <div key={post.id} className="post">
          <h2>{post.title}</h2>
          <p>{post.body.substring(0, 80)}...</p>
          <Link to={`/post/${post.id}`}>Read More</Link>
        </div>
      ))}
    </div>
  )
}

export default BlogPostsPage