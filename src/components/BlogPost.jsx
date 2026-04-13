import CommentSection from './CommentSection'

function BlogPost({ post }) {
  return (
    <div className="post">
      <h2>{post.title}</h2>
      <p>{post.content}</p>
      <p><strong>Author:</strong> {post.author}</p>
      <p><strong>Date:</strong> {post.date}</p>

      <CommentSection />
    </div>
  )
}

export default BlogPost