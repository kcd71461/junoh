import { useRef, useState, useEffect } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { ParticleCanvas } from '../components/ParticleCanvas'
import { wedding } from '../data/wedding'
import { useAudioContext } from '../contexts/AudioContext'

const credits = [
  { role: '제작', name: '준오를 10년간 짝사랑한 남자, 김창덕' },
  { role: '감독/각본/미술/잡일', name: '김창덕' },
  { role: '주연', name: '박준오 (본인은 모름)' },
  { role: '조연', name: '김희래 (준오를 빼앗아간 여자)' },
  { role: '엑스트라', name: '옥야고등학교 1학년 4반 여러분' },
]

const disclaimer = [
  '이 사이트는 실화를 바탕으로 제작되었으며,',
  '제작자의 멘탈에는 약간의 손상이 있었습니다.',
]

export default function Section8Credits() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef)
  const [showCookie, setShowCookie] = useState(false)
  const { playBgm } = useAudioContext()

  useEffect(() => {
    if (progress > 0.01 && progress < 0.05) playBgm('ending')
  }, [progress > 0.01])

  useEffect(() => {
    if (progress > 0.95) {
      const timer = setTimeout(() => setShowCookie(true), 3000)
      return () => clearTimeout(timer)
    } else { setShowCookie(false) }
  }, [progress > 0.95])

  const handleShare = () => {
    if (window.Kakao) {
      if (!window.Kakao.isInitialized() && import.meta.env.VITE_KAKAO_APP_KEY) {
        window.Kakao.init(import.meta.env.VITE_KAKAO_APP_KEY)
      }
      if (window.Kakao.isInitialized()) {
        window.Kakao.Share.sendDefault({
          objectType: 'feed',
          content: {
            title: '준오를 짝사랑한 남자의 마지막 고백',
            description: '10년간 짝사랑한 친구가 결혼한다.',
            imageUrl: window.location.origin + '/junoh/og-image.png',
            link: { mobileWebUrl: window.location.href, webUrl: window.location.href },
          },
        })
        return
      }
    }
    if (navigator.share) {
      navigator.share({ title: '준오를 짝사랑한 남자의 마지막 고백', url: window.location.href })
    }
  }

  return (
    <section ref={sectionRef} className="section" style={{ height: '300vh', background: '#1a1a2e' }}>
      <ParticleCanvas mode="stars" direction="up" count={150} />
      <div style={{
        position: 'sticky', top: 0, height: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 2rem',
      }}>
        <div style={{ transform: `translateY(${(1 - progress) * 100}%)`, textAlign: 'center', transition: 'transform 0.1s linear' }}>
          {credits.map((c, i) => (
            <div key={i} style={{ marginBottom: '2rem' }}>
              <p style={{ color: '#888', fontSize: '0.85rem', letterSpacing: '0.1em' }}>{c.role}</p>
              <p style={{ color: '#fff', fontSize: '1.1rem', marginTop: '0.3rem' }}>{c.name}</p>
            </div>
          ))}
          <div style={{ marginTop: '3rem' }}>
            {disclaimer.map((line, i) => <p key={i} style={{ color: '#666', fontSize: '0.9rem', fontStyle: 'italic' }}>{line}</p>)}
          </div>
          {progress > 0.7 && (
            <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button onClick={handleShare} style={{ padding: '12px 24px', background: '#FEE500', color: '#333', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>공유하기</button>
              <a href={wedding.originalUrl} target="_blank" rel="noopener noreferrer" style={{ padding: '12px 24px', background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '8px', textDecoration: 'none', fontWeight: 600 }}>원본 청첩장</a>
            </div>
          )}
        </div>
        {showCookie && (
          <p className="monologue" style={{ position: 'absolute', bottom: '2rem', animation: 'fadeIn 1s ease', color: '#888', fontSize: '0.95rem' }}>
            ...다음 생엔 내가 먼저 고백할게.
          </p>
        )}
      </div>
    </section>
  )
}
