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
    <div className="account-row">
      <div>
        <span className="account-row__bank">{bank}</span><br />
        <span>{number} ({holder})</span>
      </div>
      <button onClick={handleCopy} className={`account-row__copy${copied ? ' account-row__copy--done' : ''}`}>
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
    <div style={{ margin: 'var(--sp-xl) 0', padding: '0 var(--sp-md)' }}>
      <div className="account-tabs">
        <button onClick={() => setTab('groom')} className={`account-tab${tab === 'groom' ? ' account-tab--active-groom' : ''}`}>신랑측</button>
        <button onClick={() => setTab('bride')} className={`account-tab${tab === 'bride' ? ' account-tab--active-bride' : ''}`}>신부측</button>
      </div>
      {accounts.map((a, i) => <AccountRow key={`${tab}-${i}`} {...a} />)}
    </div>
  )
}
