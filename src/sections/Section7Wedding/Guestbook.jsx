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
    <div style={{ margin: 'var(--sp-xl) 0', padding: '0 var(--sp-md)' }}>
      <h3 style={{ textAlign: 'center', marginBottom: 'var(--sp-md)' }}>방명록</h3>
      <form onSubmit={handleSubmit} className="guestbook__form">
        <div className="guestbook__input-row">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="이름" maxLength={20} className="guestbook__input" />
        </div>
        <div className="guestbook__input-row">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="축하 메시지를 남겨주세요" maxLength={200} className="guestbook__input" />
          <button type="submit" className="guestbook__submit">등록</button>
        </div>
      </form>
      <div className="guestbook__list">
        {messages.map(msg => (
          <div key={msg.id} className="guestbook__msg">
            <span className="guestbook__msg-name">{msg.name}</span>
            <p className="guestbook__msg-text">{msg.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
