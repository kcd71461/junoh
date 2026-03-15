import { wedding } from '../../data/wedding'

export function LocationMap() {
  return (
    <div style={{ margin: '2rem 0', padding: '0 1rem' }}>
      <h3 style={{ textAlign: 'center', color: '#333', marginBottom: '1rem', fontSize: '1.1rem' }}>오시는 길</h3>
      <div style={{ borderRadius: '8px', overflow: 'hidden', marginBottom: '1.5rem' }}>
        <iframe src="https://map.kakao.com/link/map/테라리움서울,37.6419,127.0716" width="100%" height="250" style={{ border: 'none' }} title="결혼식 장소" loading="lazy" />
      </div>
      <div style={{ fontSize: '0.9rem', color: '#555', lineHeight: 1.8 }}>
        <p><strong>🚇 지하철:</strong> {wedding.transport.subway}</p>
        <p><strong>🚌 버스:</strong> {wedding.transport.bus.join(', ')}</p>
        <p><strong>🚗 자가용:</strong> {wedding.transport.car}</p>
        <p><strong>🅿️ 주차:</strong> {wedding.transport.parking.join(', ')}</p>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', justifyContent: 'center' }}>
        <a href="https://map.kakao.com/link/to/테라리움서울,37.6419,127.0716" target="_blank" rel="noopener noreferrer" style={{ padding: '10px 20px', background: '#FEE500', color: '#333', borderRadius: '8px', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>카카오맵</a>
        <a href="https://map.naver.com/v5/search/테라리움서울" target="_blank" rel="noopener noreferrer" style={{ padding: '10px 20px', background: '#1EC800', color: '#fff', borderRadius: '8px', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>네이버지도</a>
      </div>
    </div>
  )
}
