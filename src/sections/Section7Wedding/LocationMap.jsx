import { wedding } from '../../data/wedding'

export function LocationMap() {
  return (
    <div style={{ margin: 'var(--sp-xl) 0', padding: '0 var(--sp-md)' }}>
      <h3 style={{ textAlign: 'center', marginBottom: 'var(--sp-md)', fontSize: 'var(--fs-lg)' }}>오시는 길</h3>
      <div className="location__map">
        <iframe src="https://map.kakao.com/link/map/테라리움서울,37.6419,127.0716" title="결혼식 장소" loading="lazy" />
      </div>
      <div className="location__info">
        <p><strong>🚇 지하철:</strong> {wedding.transport.subway}</p>
        <p><strong>🚌 버스:</strong> {wedding.transport.bus.join(', ')}</p>
        <p><strong>🚗 자가용:</strong> {wedding.transport.car}</p>
        <p><strong>🅿️ 주차:</strong> {wedding.transport.parking.join(', ')}</p>
      </div>
      <div className="location__links">
        <a href="https://map.kakao.com/link/to/테라리움서울,37.6419,127.0716" target="_blank" rel="noopener noreferrer" className="location__link location__link--kakao">카카오맵</a>
        <a href="https://map.naver.com/v5/search/테라리움서울" target="_blank" rel="noopener noreferrer" className="location__link location__link--naver">네이버지도</a>
      </div>
    </div>
  )
}
