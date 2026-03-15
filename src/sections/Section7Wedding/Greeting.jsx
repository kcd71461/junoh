import { wedding } from '../../data/wedding'

export function Greeting() {
  return (
    <div style={{ textAlign: 'center', margin: '2rem 0', padding: '0 1rem' }}>
      {wedding.greeting.map((line, i) => (
        <p key={i} className="monologue" style={{ color: '#333', marginBottom: '1rem', fontSize: 'var(--font-size-base)' }}>{line}</p>
      ))}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginTop: '2rem', fontSize: '0.95rem', color: '#555' }}>
        <div><p>{wedding.groom.parents[0].name} · {wedding.groom.parents[1].name}의 아들 <strong>준오</strong></p></div>
        <div><p>{wedding.bride.parents[0].name} · {wedding.bride.parents[1].name}의 딸 <strong>희래</strong></p></div>
      </div>
    </div>
  )
}
