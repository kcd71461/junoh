import { useState } from 'react'
import { wedding } from '../../data/wedding'
import { copyToClipboard } from '../../utils/clipboard'

function AccountRow({ bank, number, holder }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = async () => {
    await copyToClipboard(number)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #eee', fontSize: '0.9rem', color: '#333' }}>
      <div>
        <span style={{ color: '#888' }}>{bank}</span><br />
        <span>{number} ({holder})</span>
      </div>
      <button onClick={handleCopy} style={{ background: copied ? '#4CAF50' : '#f39c12', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}>
        {copied ? '복사됨' : '복사'}
      </button>
    </div>
  )
}

export function AccountInfo() {
  const [tab, setTab] = useState('groom')
  const accounts = tab === 'groom'
    ? [...wedding.groom.accounts, ...wedding.groom.parents.map(p => ({ bank: p.bank, number: p.number, holder: p.name }))]
    : [...wedding.bride.accounts, ...wedding.bride.parents.map(p => ({ bank: p.bank, number: p.number, holder: p.name }))]

  return (
    <div style={{ margin: '2rem 0', padding: '0 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <button onClick={() => setTab('groom')} style={{ padding: '8px 24px', borderRadius: '20px', border: 'none', background: tab === 'groom' ? '#339999' : '#eee', color: tab === 'groom' ? '#fff' : '#666', cursor: 'pointer' }}>신랑측</button>
        <button onClick={() => setTab('bride')} style={{ padding: '8px 24px', borderRadius: '20px', border: 'none', background: tab === 'bride' ? '#E88A8A' : '#eee', color: tab === 'bride' ? '#fff' : '#666', cursor: 'pointer' }}>신부측</button>
      </div>
      {accounts.map((a, i) => <AccountRow key={`${tab}-${i}`} {...a} />)}
    </div>
  )
}
