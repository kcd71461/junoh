import { useState } from 'react'

export function Guestbook() {
  const [messages, setMessages] = useState([
    { id: '1', name: '도니', text: '행복만 가득한 쀼의 세계로~💗' },
    { id: '2', name: '우주젤리펀치', text: '우주에서 제일 예쁜 부부로 살길🌹' },
  ])
  const [name, setName] = useState('')
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !text.trim()) return
    setMessages(prev => [{ id: Date.now().toString(), name: name.trim(), text: text.trim() }, ...prev])
    setName('')
    setText('')
  }

  return (
    <div style={{ margin: '2rem 0', padding: '0 1rem' }}>
      <h3 style={{ textAlign: 'center', color: '#333', marginBottom: '1rem' }}>방명록</h3>
      <form onSubmit={handleSubmit} style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="이름" maxLength={20} style={{ flex: 1, padding: '8px 12px', borderRadius: '4px', border: '1px solid #ddd', fontSize: '0.9rem' }} />
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="축하 메시지를 남겨주세요" maxLength={200} style={{ flex: 1, padding: '8px 12px', borderRadius: '4px', border: '1px solid #ddd', fontSize: '0.9rem' }} />
          <button type="submit" style={{ padding: '8px 16px', background: '#f39c12', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem' }}>등록</button>
        </div>
      </form>
      <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
        {messages.map(msg => (
          <div key={msg.id} style={{ padding: '12px', borderBottom: '1px solid #eee', fontSize: '0.9rem', color: '#333' }}>
            <strong>{msg.name}</strong>
            <p style={{ marginTop: '4px' }}>{msg.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
