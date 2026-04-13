import { useState } from 'react'

function CommentForm({ onAdd }) {
  const [name, setName] = useState('')
  const [text, setText] = useState('')

  const handleSubmit = () => {
    if (name && text) {
      onAdd({ name, text })
      setName('')
      setText('')
    }
  }

  return (
    <div>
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

export default CommentForm