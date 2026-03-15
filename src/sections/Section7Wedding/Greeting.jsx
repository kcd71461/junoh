import { wedding } from '../../data/wedding'

export function Greeting() {
  return (
    <div style={{ textAlign: 'center', margin: 'var(--sp-xl) 0', padding: '0 var(--sp-md)' }}>
      {wedding.greeting.map((line, i) => (
        <p key={i} className="greeting__text">{line}</p>
      ))}
      <div className="greeting__parents">
        <div><p>{wedding.groom.parents[0].name} · {wedding.groom.parents[1].name}의 아들 <strong>준오</strong></p></div>
        <div><p>{wedding.bride.parents[0].name} · {wedding.bride.parents[1].name}의 딸 <strong>희래</strong></p></div>
      </div>
    </div>
  )
}
