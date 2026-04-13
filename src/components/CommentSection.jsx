import { useState } from 'react'

function CommentSection() {
  const [comment, setComment] = useState("")

  return (
    <div className="comments">
      <h3>Comments</h3>

      <input
        type="text"
        placeholder="Write a comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button onClick={() => setComment("")}>Submit</button>

      <ul>
        <li>Nice post!</li>
        <li>This helped me understand React better.</li>
      </ul>
    </div>
  )
}

export default CommentSection