# 준오 결혼 축하 인터랙티브 사이트 Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 준오의 결혼을 축하하는 인터랙티브 스토리텔링 웹사이트를 만든다. 김창덕의 시점에서 짝사랑하던 친구를 떠나보내는 코믹+감성 스토리를 스크롤 기반 시네마틱 연출로 구현하고, 실제 청첩장 기능도 포함한다.

**Architecture:** Single-page React app with GSAP ScrollTrigger driving section transitions. Each of 8 story sections is a lazy-loaded React component. Three.js handles particle effects (stars, fireflies, petals). Howler.js manages BGM crossfades and SFX. Firebase Firestore powers the guestbook. Deployed to GitHub Pages.

**Tech Stack:** Vite, React 18, GSAP + ScrollTrigger, Three.js, Howler.js, Firebase Firestore, GitHub Pages

**Spec:** `docs/superpowers/specs/2026-03-15-junoh-wedding-site-design.md`

---

## File Structure

```
src/
├── main.jsx                    # Entry point, font loading
├── App.jsx                     # Root: preloader → entry gate → scroll container
├── index.css                   # Global styles, fonts, CSS variables, reduced-motion
├── data/
│   └── wedding.js              # All wedding info (names, dates, accounts, transport)
├── contexts/
│   └── AudioContext.jsx        # AudioProvider for shared audio state
├── hooks/
│   ├── useScrollProgress.js    # GSAP ScrollTrigger wrapper per section
│   ├── useAudio.js             # Howler.js BGM/SFX manager
│   └── useReducedMotion.js     # prefers-reduced-motion detection
├── components/
│   ├── Preloader.jsx           # Loading screen with star animation
│   ├── EntryGate.jsx           # "스토리 시작하기" splash + AudioContext init
│   ├── MuteButton.jsx          # Fixed top-right 🔊/🔇 toggle
│   ├── ScrollArrow.jsx         # Bounce arrow for scroll hint
│   ├── TypeWriter.jsx          # Scroll-triggered typing text effect
│   ├── Polaroid.jsx            # Photo in polaroid frame with caption
│   ├── Toast.jsx               # Floating toast notification
│   ├── EasterEgg.jsx           # Click-counter easter egg wrapper
│   ├── ParticleCanvas.jsx      # Three.js particle system (stars/fireflies/petals)
│   ├── GlassBreak.jsx          # 2D Canvas crack overlay + GSAP fragments
│   ├── KakaoChat.jsx           # Fake KakaoTalk chat UI
│   ├── FilmGrain.jsx           # CSS film grain + vignette overlay
│   └── CalligraphyNames.jsx    # SVG stroke animation for wedding names
├── sections/
│   ├── Section1Opening.jsx     # 오프닝: dark sky + stars + typing
│   ├── Section2HighSchool.jsx  # 고교시절: sepia + VHS + graduation
│   ├── Section3Reunion.jsx     # 재회: blue + airplane + restaurant
│   ├── Section4Living.jsx      # 동거 4년: vivid + polaroids + travel
│   ├── Section5Betrayal.jsx    # 배신: dark red + kakao + glass break
│   ├── Section6Truth.jsx       # 진심: blue→gold + back view + monologue
│   ├── Section7Wedding/
│   │   ├── index.jsx           # 축하: gold + actual wedding info
│   │   ├── CountdownTimer.jsx  # D-day / post-wedding counter
│   │   ├── Greeting.jsx        # 인사말 + 양가 부모
│   │   ├── AccountInfo.jsx     # 계좌번호 accordion + copy
│   │   ├── LocationMap.jsx     # 카카오맵 iframe + transport info
│   │   ├── Gallery.jsx         # Lightbox gallery with swipe
│   │   └── Guestbook.jsx       # Firebase guestbook CRUD
│   └── Section8Credits.jsx     # 크레딧: dark + rising stars + cookie
├── utils/
│   ├── clipboard.js            # Copy to clipboard helper
│   └── date.js                 # D-day calculation
└── assets/
    └── audio/                  # BGM + SFX files (placeholder until sourced)

public/
├── images/                     # Optimized WebP images (from originals)
└── og-image.png                # OG preview image 1200x630
```

---

## Chunk 1: Project Scaffold & Core Infrastructure

### Task 1: Vite + React 프로젝트 초기화

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/index.css`

- [ ] **Step 1: Vite 프로젝트 생성**

```bash
cd /Users/kimchangdeog/workspace/junoh
npm create vite@latest . -- --template react
```

선택사항이 나오면 현재 디렉토리에 생성 확인 (기존 파일 무시).

- [ ] **Step 2: 핵심 의존성 설치**

```bash
npm install gsap @gsap/react three @react-three/fiber howler firebase
```

- [ ] **Step 3: 개발 의존성 설치**

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

- [ ] **Step 4: vite.config.js 수정 — GitHub Pages base path + test 설정**

```js
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/junoh/',
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test-setup.js',
  },
})
```

- [ ] **Step 5: test setup 파일 생성**

```js
// src/test-setup.js
import '@testing-library/jest-dom'
```

- [ ] **Step 6: dev 서버 확인**

```bash
npm run dev
```

Expected: 브라우저에서 Vite 기본 페이지 표시

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: scaffold Vite + React project with dependencies"
```

---

### Task 2: 글로벌 스타일 + 폰트 + CSS 변수

**Files:**
- Create: `src/index.css`

- [ ] **Step 1: index.css 작성 — 폰트, CSS 변수, 리셋, 반응형**

```css
/* src/index.css */
@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css');
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&display=swap');

:root {
  /* Section color moods */
  --color-dark-1: #1a1a2e;
  --color-dark-2: #16213e;
  --color-sepia-1: #ffecd2;
  --color-sepia-2: #fcb69f;
  --color-blue-1: #16213e;
  --color-blue-2: #3498db;
  --color-vivid-1: #f39c12;
  --color-vivid-2: #e94560;
  --color-darkred-1: #2c3e50;
  --color-darkred-2: #e94560;
  --color-gold: #f39c12;
  --color-white: #ffecd2;

  /* Typography */
  --font-body: 'Pretendard Variable', 'Inter', -apple-system, sans-serif;
  --font-monologue: 'KoPubWorldDotum_Pro Light', 'Pretendard Variable', sans-serif;
  --font-handwriting: 'Cafe24Ssurround', cursive;
  --font-size-base: clamp(1rem, 2.5vw, 1.125rem);
  --font-size-lg: clamp(1.25rem, 3vw, 1.5rem);
  --font-size-xl: clamp(1.5rem, 4vw, 2rem);
  --font-size-2xl: clamp(2rem, 5vw, 3rem);
}

*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

@media (min-width: 768px) {
  html { font-size: 18px; }
}

body {
  font-family: var(--font-body);
  background: var(--color-dark-1);
  color: #fff;
  overflow-x: hidden;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

/* Monologue text style */
.monologue {
  font-family: var(--font-monologue);
  font-size: var(--font-size-lg);
  line-height: 1.8;
  letter-spacing: 0.02em;
}

.handwriting {
  font-family: var(--font-handwriting);
}

/* Section base */
.section {
  position: relative;
  width: 100%;
  overflow: hidden;
}

/* Mobile-first full-height sections */
.section--pinned {
  height: 100vh;
  position: relative;
}
```

- [ ] **Step 2: KoPubWorld + Cafe24Ssurround 폰트 로드 확인**

index.html `<head>`에 추가:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/niceplugin/NanumBarunpen/style.css">
<link href="https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_twelve@1.1/Cafe24Ssurround.woff2" crossorigin as="font" rel="preload">
```

Note: KoPubWorld는 WOFF2 직접 호스팅이 필요할 수 있음. 대안으로 Noto Serif KR Light 사용 가능.

- [ ] **Step 3: Commit**

```bash
git add src/index.css index.html
git commit -m "style: add global CSS with fonts, variables, and responsive base"
```

---

### Task 3: 웨딩 데이터 모듈

**Files:**
- Create: `src/data/wedding.js`
- Test: `src/data/wedding.test.js`

- [ ] **Step 1: 테스트 작성**

```js
// src/data/wedding.test.js
import { describe, it, expect } from 'vitest'
import { wedding } from './wedding'

describe('wedding data', () => {
  it('has correct date', () => {
    expect(wedding.date).toBe('2026-05-23T14:20:00+09:00')
  })

  it('has groom and bride info', () => {
    expect(wedding.groom.name).toBe('박준오')
    expect(wedding.bride.name).toBe('김희래')
  })

  it('has all 6 bank accounts', () => {
    const groomAccounts = wedding.groom.accounts.length + wedding.groom.parents.length
    const brideAccounts = wedding.bride.accounts.length + wedding.bride.parents.length
    expect(groomAccounts + brideAccounts).toBe(6)
  })
})
```

- [ ] **Step 2: 테스트 실패 확인**

```bash
npx vitest run src/data/wedding.test.js
```

Expected: FAIL

- [ ] **Step 3: wedding.js 작성**

```js
// src/data/wedding.js
export const wedding = {
  date: '2026-05-23T14:20:00+09:00',
  venue: {
    name: '테라리움 서울',
    floor: '8층',
    address: '서울 노원구 노원로 247',
    building: '서울온천',
  },
  groom: {
    name: '박준오',
    phone: '010-4908-7506',
    accounts: [
      { bank: '카카오뱅크', number: '3333366691742', holder: '박준오' },
    ],
    parents: [
      { role: '아버지', name: '박성수', bank: '기업은행', number: '52001078101013' },
      { role: '어머니', name: '한광진', bank: '농협', number: '81704052008425' },
    ],
  },
  bride: {
    name: '김희래',
    phone: '010-7228-6892',
    accounts: [
      { bank: '카카오뱅크', number: '3333366692720', holder: '김희래' },
    ],
    parents: [
      { role: '아버지', name: '김남욱', bank: '토스뱅크', number: '100078818671' },
      { role: '어머니', name: '조순옥', bank: '농협', number: '55212075570' },
    ],
  },
  transport: {
    subway: '7호선 하계역 2번 출구 (셔틀버스/도보 10분)',
    bus: ['100번(간선)', '1141번(지선)', '1221번(지선)', '1224번(지선)', '1132번(지선)'],
    car: "네비게이션 '테라리움서울' 또는 '서울온천' 검색, 2시간 무료 주차",
    parking: ['투루파킹', '대진고', '용동초교', '테크노타운'],
  },
  greeting: [
    '저희 두 사람의 작은 만남이 사랑의 결실을 이루어 소중한 결혼식을 올리게 되었습니다.',
    '평생 서로 귀하게 여기며 첫 마음 그대로 존중하고 배려하며 살겠습니다.',
  ],
  originalUrl: 'https://maisondemarie.co.kr/card/junoheerae',
}
```

- [ ] **Step 4: 테스트 통과 확인**

```bash
npx vitest run src/data/wedding.test.js
```

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/data/
git commit -m "feat: add wedding data module with tests"
```

---

### Task 4: 유틸리티 함수 (clipboard, date)

**Files:**
- Create: `src/utils/clipboard.js`, `src/utils/date.js`
- Test: `src/utils/date.test.js`

- [ ] **Step 1: date 유틸 테스트 작성**

```js
// src/utils/date.test.js
import { describe, it, expect, vi } from 'vitest'
import { getDday, formatCountdown } from './date'

describe('getDday', () => {
  it('returns positive days before wedding', () => {
    vi.setSystemTime(new Date('2026-05-20T00:00:00+09:00'))
    expect(getDday('2026-05-23T14:20:00+09:00')).toBe(3)
    vi.useRealTimers()
  })

  it('returns 0 on wedding day', () => {
    vi.setSystemTime(new Date('2026-05-23T10:00:00+09:00'))
    expect(getDday('2026-05-23T14:20:00+09:00')).toBe(0)
    vi.useRealTimers()
  })

  it('returns negative days after wedding', () => {
    vi.setSystemTime(new Date('2026-05-25T00:00:00+09:00'))
    expect(getDday('2026-05-23T14:20:00+09:00')).toBe(-2)
    vi.useRealTimers()
  })
})

describe('formatCountdown', () => {
  it('formats before wedding as D-N', () => {
    expect(formatCountdown(3)).toBe('D-3')
  })

  it('formats wedding day as D-Day', () => {
    expect(formatCountdown(0)).toBe('D-Day')
  })

  it('formats after wedding as 결혼한 지 N일', () => {
    expect(formatCountdown(-10)).toBe('결혼한 지 10일')
  })
})
```

- [ ] **Step 2: 테스트 실패 확인**

```bash
npx vitest run src/utils/date.test.js
```

- [ ] **Step 3: date.js 구현**

```js
// src/utils/date.js
export function getDday(targetDateStr) {
  const now = new Date()
  const target = new Date(targetDateStr)
  const nowDate = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const targetDate = new Date(target.getFullYear(), target.getMonth(), target.getDate())
  const diff = targetDate - nowDate
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

export function formatCountdown(dday) {
  if (dday > 0) return `D-${dday}`
  if (dday === 0) return 'D-Day'
  return `결혼한 지 ${Math.abs(dday)}일`
}
```

- [ ] **Step 4: clipboard.js 작성**

```js
// src/utils/clipboard.js
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // fallback for older browsers
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const success = document.execCommand('copy')
    document.body.removeChild(textarea)
    return success
  }
}
```

- [ ] **Step 5: 테스트 통과 확인**

```bash
npx vitest run src/utils/date.test.js
```

Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/utils/
git commit -m "feat: add date and clipboard utility functions"
```

---

### Task 5: 커스텀 훅 — useReducedMotion, useScrollProgress

**Files:**
- Create: `src/hooks/useReducedMotion.js`, `src/hooks/useScrollProgress.js`

- [ ] **Step 1: useReducedMotion 작성**

```js
// src/hooks/useReducedMotion.js
import { useState, useEffect } from 'react'

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = (e) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return reduced
}
```

- [ ] **Step 2: useScrollProgress 작성**

```js
// src/hooks/useScrollProgress.js
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollProgress(sectionRef, options = {}) {
  const [progress, setProgress] = useState(0)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current) return

    triggerRef.current = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: options.start || 'top top',
      end: options.end || 'bottom top',
      scrub: true,
      pin: options.pin || false,
      onUpdate: (self) => setProgress(self.progress),
    })

    return () => triggerRef.current?.kill()
  }, [sectionRef, options.start, options.end, options.pin])

  return progress
}
```

- [ ] **Step 3: Commit**

```bash
git add src/hooks/
git commit -m "feat: add useReducedMotion and useScrollProgress hooks"
```

---

### Task 6: 오디오 시스템 (useAudio hook)

**Files:**
- Create: `src/hooks/useAudio.js`
- Create: `src/components/MuteButton.jsx`

- [ ] **Step 1: useAudio 훅 작성**

```js
// src/hooks/useAudio.js
import { useRef, useState, useCallback, useEffect } from 'react'
import { Howl, Howler } from 'howler'

const bgmTracks = {
  piano: '/junoh/audio/bgm-piano.mp3',
  city: '/junoh/audio/bgm-city.mp3',
  upbeat: '/junoh/audio/bgm-upbeat.mp3',
  wedding: '/junoh/audio/bgm-wedding.mp3',
  ending: '/junoh/audio/bgm-ending.mp3',
}

const sfxSprite = {
  src: ['/junoh/audio/sfx-sprite.mp3'],
  sprite: {
    pencil: [0, 1000],
    snore: [1000, 2000],
    notification: [3000, 1000],
    shutter: [4000, 800],
    dramatic: [5000, 1500],
    glass: [7000, 2000],
    wind: [9000, 3000],
    firework: [12000, 2000],
    applause: [14000, 3000],
  },
}

export function useAudio() {
  const [muted, setMuted] = useState(false)
  const [initialized, setInitialized] = useState(false)
  const currentBgm = useRef(null)
  const sfxHowl = useRef(null)

  const init = useCallback(() => {
    if (initialized) return
    sfxHowl.current = new Howl(sfxSprite)
    setInitialized(true)
  }, [initialized])

  const playBgm = useCallback((trackKey) => {
    if (!initialized) return
    if (currentBgm.current) {
      currentBgm.current.fade(currentBgm.current.volume(), 0, 1000)
      const old = currentBgm.current
      setTimeout(() => old.unload(), 1500)
    }

    const track = new Howl({
      src: [bgmTracks[trackKey]],
      loop: true,
      volume: 0,
    })
    track.play()
    track.fade(0, 0.4, 1000)
    currentBgm.current = track
  }, [initialized])

  const stopBgm = useCallback(() => {
    if (currentBgm.current) {
      currentBgm.current.fade(currentBgm.current.volume(), 0, 500)
      const old = currentBgm.current
      setTimeout(() => { old.stop(); old.unload() }, 600)
      currentBgm.current = null
    }
  }, [])

  const playSfx = useCallback((name) => {
    if (!initialized || !sfxHowl.current) return
    sfxHowl.current.play(name)
  }, [initialized])

  const toggleMute = useCallback(() => {
    setMuted(prev => {
      Howler.mute(!prev)
      return !prev
    })
  }, [])

  useEffect(() => {
    return () => {
      currentBgm.current?.unload()
      sfxHowl.current?.unload()
    }
  }, [])

  return { init, playBgm, stopBgm, playSfx, toggleMute, muted, initialized }
}
```

- [ ] **Step 2: MuteButton 컴포넌트 작성**

```jsx
// src/components/MuteButton.jsx
import { useAudio } from '../hooks/useAudio'

export function MuteButton() {
  const { muted, toggleMute } = useAudio()

  return (
    <button
      onClick={toggleMute}
      aria-label={muted ? '소리 켜기' : '소리 끄기'}
      style={{
        position: 'fixed',
        top: '1rem',
        right: '1rem',
        zIndex: 9999,
        background: 'rgba(0,0,0,0.5)',
        border: 'none',
        borderRadius: '50%',
        width: '44px',
        height: '44px',
        fontSize: '1.25rem',
        cursor: 'pointer',
        color: '#fff',
        backdropFilter: 'blur(4px)',
      }}
    >
      {muted ? '🔇' : '🔊'}
    </button>
  )
}
```

Note: useAudio 훅은 Context로 공유해야 함. Task 8에서 AudioProvider로 래핑.

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useAudio.js src/components/MuteButton.jsx
git commit -m "feat: add audio system with BGM crossfade and SFX sprite"
```

---

### Task 7: 공통 컴포넌트 — TypeWriter, Polaroid, Toast, ScrollArrow

**Files:**
- Create: `src/components/TypeWriter.jsx`, `src/components/Polaroid.jsx`, `src/components/Toast.jsx`, `src/components/ScrollArrow.jsx`

- [ ] **Step 1: TypeWriter 컴포넌트**

```jsx
// src/components/TypeWriter.jsx
import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export function TypeWriter({ text, progress, startAt = 0, endAt = 1, className = '' }) {
  const ref = useRef(null)
  const localProgress = Math.max(0, Math.min(1, (progress - startAt) / (endAt - startAt)))
  const visibleChars = Math.floor(text.length * localProgress)

  return (
    <p ref={ref} className={`monologue ${className}`} aria-label={text}>
      {text.slice(0, visibleChars)}
      {visibleChars < text.length && (
        <span style={{ opacity: localProgress > 0 ? 1 : 0 }} className="cursor">|</span>
      )}
    </p>
  )
}
```

- [ ] **Step 2: Polaroid 컴포넌트**

```jsx
// src/components/Polaroid.jsx
export function Polaroid({ src, alt, caption, rotation = 0, onClick }) {
  return (
    <div
      className="polaroid"
      onClick={onClick}
      style={{
        transform: `rotate(${rotation}deg)`,
        background: '#fff',
        padding: '12px 12px 40px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        cursor: onClick ? 'pointer' : 'default',
        display: 'inline-block',
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{ width: '100%', maxWidth: '300px', display: 'block' }}
        loading="lazy"
      />
      {caption && (
        <p className="handwriting" style={{
          textAlign: 'center',
          marginTop: '8px',
          color: '#333',
          fontSize: '0.9rem',
        }}>
          {caption}
        </p>
      )}
    </div>
  )
}
```

- [ ] **Step 3: Toast 컴포넌트**

```jsx
// src/components/Toast.jsx
import { useState, useEffect } from 'react'

export function Toast({ message, visible, duration = 2000, onClose }) {
  useEffect(() => {
    if (visible && onClose) {
      const timer = setTimeout(onClose, duration)
      return () => clearTimeout(timer)
    }
  }, [visible, duration, onClose])

  if (!visible) return null

  return (
    <div style={{
      position: 'fixed',
      bottom: '2rem',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'rgba(0,0,0,0.8)',
      color: '#fff',
      padding: '12px 24px',
      borderRadius: '24px',
      fontSize: '0.9rem',
      zIndex: 9998,
      animation: 'fadeInUp 0.3s ease',
    }}>
      {message}
    </div>
  )
}
```

- [ ] **Step 4: ScrollArrow 컴포넌트**

```jsx
// src/components/ScrollArrow.jsx
export function ScrollArrow() {
  return (
    <div style={{
      position: 'absolute',
      bottom: '2rem',
      left: '50%',
      transform: 'translateX(-50%)',
      animation: 'bounce 2s infinite',
      opacity: 0.6,
      fontSize: '1.5rem',
    }}>
      ↓
    </div>
  )
}
```

- [ ] **Step 5: index.css에 애니메이션 키프레임 추가**

```css
@keyframes bounce {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(-10px); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateX(-50%) translateY(10px); }
  to { opacity: 1; transform: translateX(-50%) translateY(0); }
}

.cursor {
  animation: blink 0.8s infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
```

- [ ] **Step 6: Commit**

```bash
git add src/components/TypeWriter.jsx src/components/Polaroid.jsx src/components/Toast.jsx src/components/ScrollArrow.jsx src/index.css
git commit -m "feat: add shared UI components (TypeWriter, Polaroid, Toast, ScrollArrow)"
```

---

### Task 8: Three.js ParticleCanvas 컴포넌트

**Files:**
- Create: `src/components/ParticleCanvas.jsx`

- [ ] **Step 1: ParticleCanvas 작성 — 별/반딧불이/꽃잎 모드**

```jsx
// src/components/ParticleCanvas.jsx
import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useReducedMotion } from '../hooks/useReducedMotion'

function Particles({ count = 200, mode = 'stars', direction = 'down' }) {
  const mesh = useRef()
  const reducedMotion = useReducedMotion()

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5
    }
    return positions
  }, [count])

  const color = useMemo(() => {
    switch (mode) {
      case 'stars': return '#ffffff'
      case 'fireflies': return '#f39c12'
      case 'petals': return '#ffb6c1'
      case 'hearts': return '#e94560'
      default: return '#ffffff'
    }
  }, [mode])

  useFrame((_, delta) => {
    if (reducedMotion || !mesh.current) return
    const positions = mesh.current.geometry.attributes.position.array
    const speed = direction === 'up' ? 0.3 : -0.3

    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] += speed * delta
      // Reset particles that go off screen
      if (direction === 'down' && positions[i * 3 + 1] < -5) {
        positions[i * 3 + 1] = 5
      }
      if (direction === 'up' && positions[i * 3 + 1] > 5) {
        positions[i * 3 + 1] = -5
      }
      // Gentle horizontal drift
      positions[i * 3] += Math.sin(Date.now() * 0.001 + i) * 0.002
    }
    mesh.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={particles}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={mode === 'stars' ? 0.03 : 0.05}
        color={color}
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  )
}

export function ParticleCanvas({ mode = 'stars', direction = 'down', count = 200 }) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return (
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse, rgba(255,255,255,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
    )
  }

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 1.5]}>
        <Particles count={count} mode={mode} direction={direction} />
      </Canvas>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ParticleCanvas.jsx
git commit -m "feat: add Three.js ParticleCanvas with star/firefly/petal modes"
```

---

### Task 9: Preloader + EntryGate + App 셸

**Files:**
- Create: `src/components/Preloader.jsx`, `src/components/EntryGate.jsx`
- Modify: `src/App.jsx`

- [ ] **Step 1: Preloader 작성**

```jsx
// src/components/Preloader.jsx
import { useState, useEffect } from 'react'

export function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Simulate loading (replace with real asset loading later)
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 500)
          return 100
        }
        return prev + 2
      })
    }, 30)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: '#1a1a2e',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10000,
    }}>
      <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '1rem' }}>
        로딩중...
      </div>
      <div style={{
        width: '200px',
        height: '2px',
        background: '#333',
        borderRadius: '1px',
        overflow: 'hidden',
      }}>
        <div style={{
          width: `${progress}%`,
          height: '100%',
          background: '#f39c12',
          transition: 'width 0.1s',
        }} />
      </div>
      <div style={{ fontSize: '0.8rem', color: '#555', marginTop: '0.5rem' }}>
        {progress}%
      </div>
    </div>
  )
}
```

- [ ] **Step 2: EntryGate 작성**

```jsx
// src/components/EntryGate.jsx
import { ParticleCanvas } from './ParticleCanvas'

export function EntryGate({ onEnter }) {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: '#1a1a2e',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9000,
    }}>
      <ParticleCanvas mode="stars" count={100} />
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <p style={{
          fontSize: 'var(--font-size-base)',
          color: '#888',
          marginBottom: '0.5rem',
          letterSpacing: '0.1em',
        }}>
          준오에게 보내는 마지막 이야기
        </p>
        <h1 style={{
          fontSize: 'var(--font-size-2xl)',
          fontWeight: 300,
          color: '#fff',
          marginBottom: '2rem',
          fontFamily: 'var(--font-monologue)',
        }}>
          그 녀석이 결혼한다
        </h1>
        <button
          onClick={onEnter}
          style={{
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.3)',
            color: '#fff',
            padding: '14px 40px',
            fontSize: '1rem',
            cursor: 'pointer',
            borderRadius: '4px',
            transition: 'all 0.3s',
            letterSpacing: '0.1em',
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.1)'
            e.target.style.borderColor = 'rgba(255,255,255,0.6)'
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'transparent'
            e.target.style.borderColor = 'rgba(255,255,255,0.3)'
          }}
        >
          스토리 시작하기
        </button>
      </div>
    </div>
  )
}
```

- [ ] **Step 3: App.jsx 셸 작성**

```jsx
// src/App.jsx
import { useState, useCallback, lazy, Suspense } from 'react'
import { Preloader } from './components/Preloader'
import { EntryGate } from './components/EntryGate'
import { MuteButton } from './components/MuteButton'

const Section1Opening = lazy(() => import('./sections/Section1Opening'))
const Section2HighSchool = lazy(() => import('./sections/Section2HighSchool'))
const Section3Reunion = lazy(() => import('./sections/Section3Reunion'))
const Section4Living = lazy(() => import('./sections/Section4Living'))
const Section5Betrayal = lazy(() => import('./sections/Section5Betrayal'))
const Section6Truth = lazy(() => import('./sections/Section6Truth'))
const Section7Wedding = lazy(() => import('./sections/Section7Wedding'))
const Section8Credits = lazy(() => import('./sections/Section8Credits'))

export default function App() {
  const [phase, setPhase] = useState('loading') // loading → gate → story

  const handleLoadComplete = useCallback(() => setPhase('gate'), [])
  const handleEnter = useCallback(() => {
    // TODO: init audio context here
    setPhase('story')
  }, [])

  if (phase === 'loading') {
    return <Preloader onComplete={handleLoadComplete} />
  }

  if (phase === 'gate') {
    return <EntryGate onEnter={handleEnter} />
  }

  return (
    <>
      <MuteButton />
      <main>
        <Suspense fallback={null}>
          <Section1Opening />
          <Section2HighSchool />
          <Section3Reunion />
          <Section4Living />
          <Section5Betrayal />
          <Section6Truth />
          <Section7Wedding />
          <Section8Credits />
        </Suspense>
      </main>
    </>
  )
}
```

- [ ] **Step 4: 섹션 placeholder 파일들 생성 (8개)**

각 섹션에 빈 placeholder 작성:

```jsx
// src/sections/Section1Opening.jsx (모든 섹션에 동일 패턴)
export default function Section1Opening() {
  return (
    <section className="section" style={{ height: '300vh', background: '#1a1a2e' }}>
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: '#555' }}>Section 1: 오프닝 (구현 예정)</p>
      </div>
    </section>
  )
}
```

파일명: `Section1Opening.jsx`, `Section2HighSchool.jsx`, `Section3Reunion.jsx`, `Section4Living.jsx`, `Section5Betrayal.jsx`, `Section6Truth.jsx`, `Section7Wedding.jsx`, `Section8Credits.jsx`

각각 섹션 번호와 이름만 다르게.

- [ ] **Step 5: dev 서버에서 전체 흐름 확인**

```bash
npm run dev
```

Expected: 로딩 → 엔트리 게이트 → 스토리 시작 버튼 클릭 → 8개 섹션 placeholder 표시

- [ ] **Step 6: Commit**

```bash
git add src/
git commit -m "feat: add app shell with preloader, entry gate, and section placeholders"
```

---

### Task 10: 이미지 최적화 + public 폴더 구성

**Files:**
- Move/optimize: `images/` → `public/images/`

- [ ] **Step 1: sharp 설치**

```bash
npm install -D sharp-cli
```

Note: sharp-cli가 없으면 수동으로 처리. 대안으로 macOS sips 또는 cwebp 사용.

- [ ] **Step 2: 이미지를 public/images/로 복사 + WebP 변환 스크립트**

```bash
mkdir -p public/images
```

각 이미지를 WebP로 변환 (cwebp가 설치되어 있다면):

```bash
for f in images/*.{jpg,JPG}; do
  name=$(basename "$f" | sed 's/\.[^.]*$//')
  cwebp -q 80 -resize 1200 0 "$f" -o "public/images/${name}.webp"
done
```

cwebp가 없으면 원본을 그대로 복사:

```bash
cp images/* public/images/
```

- [ ] **Step 3: Commit**

```bash
git add public/images/
git commit -m "assets: add optimized wedding images to public folder"
```

---

## Chunk 2: Story Sections 1-4

### Task 11: Section 1 — 오프닝

**Files:**
- Modify: `src/sections/Section1Opening.jsx`

- [ ] **Step 1: Section1Opening 구현**

```jsx
// src/sections/Section1Opening.jsx
import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ParticleCanvas } from '../components/ParticleCanvas'
import { TypeWriter } from '../components/TypeWriter'
import { ScrollArrow } from '../components/ScrollArrow'
import { useScrollProgress } from '../hooks/useScrollProgress'

gsap.registerPlugin(ScrollTrigger)

const lines = [
  { text: '2026년 5월 23일.', start: 0.05, end: 0.2 },
  { text: '준오가 결혼한다.', start: 0.25, end: 0.45 },
  { text: '...나를 두고.', start: 0.55, end: 0.75 },
]

export default function Section1Opening() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef, {
    start: 'top top',
    end: 'bottom top',
    pin: false,
  })

  // Screen shake at the end
  const shakeActive = progress > 0.8 && progress < 0.9

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        height: '300vh',
        background: `linear-gradient(to bottom, #1a1a2e, #16213e)`,
        position: 'relative',
      }}
    >
      <div style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        animation: shakeActive ? 'shake 0.1s infinite' : 'none',
      }}>
        <ParticleCanvas mode="stars" direction="down" count={200} />
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '0 2rem' }}>
          {lines.map((line, i) => (
            <TypeWriter
              key={i}
              text={line.text}
              progress={progress}
              startAt={line.start}
              endAt={line.end}
              className={i === 2 ? 'monologue' : 'monologue'}
            />
          ))}
        </div>
        {progress < 0.1 && <ScrollArrow />}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: shake 키프레임을 index.css에 추가**

```css
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-3px); }
  75% { transform: translateX(3px); }
}
```

- [ ] **Step 3: 브라우저에서 확인**

```bash
npm run dev
```

Expected: 엔트리 게이트 → 스크롤 시 텍스트 타이핑 → 흔들림 효과

- [ ] **Step 4: Commit**

```bash
git add src/sections/Section1Opening.jsx src/index.css
git commit -m "feat: implement Section 1 opening with stars and typing effect"
```

---

### Task 12: FilmGrain 컴포넌트 + Section 2 — 고교시절

**Files:**
- Create: `src/components/FilmGrain.jsx`
- Modify: `src/sections/Section2HighSchool.jsx`

- [ ] **Step 1: FilmGrain 컴포넌트**

```jsx
// src/components/FilmGrain.jsx
export function FilmGrain() {
  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      zIndex: 10,
      opacity: 0.15,
      background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      mixBlendMode: 'overlay',
    }} />
  )
}
```

- [ ] **Step 2: Section2HighSchool 구현**

```jsx
// src/sections/Section2HighSchool.jsx
import { useRef, useState } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { TypeWriter } from '../components/TypeWriter'
import { Polaroid } from '../components/Polaroid'
import { FilmGrain } from '../components/FilmGrain'
import { Toast } from '../components/Toast'
import { EasterEgg } from '../components/EasterEgg'

export default function Section2HighSchool() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef)
  const [showToast, setShowToast] = useState(false)

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        height: '400vh',
        background: `linear-gradient(to bottom, #ffecd2, #fcb69f)`,
        position: 'relative',
      }}
    >
      <FilmGrain />
      <div style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        filter: 'sepia(0.3)',
        padding: '0 2rem',
      }}>
        {/* 2-1: 첫 만남 */}
        {progress < 0.5 && (
          <div style={{ textAlign: 'center', color: '#333' }}>
            <TypeWriter text="2012년. 옥야고등학교 1학년 4반." progress={progress} startAt={0.02} endAt={0.15} className="monologue" />
            <TypeWriter text="그 녀석은 언제나 웃고 있었다." progress={progress} startAt={0.18} endAt={0.3} className="monologue" />
            {progress > 0.2 && (
              <div style={{
                marginTop: '2rem',
                opacity: Math.min(1, (progress - 0.2) * 5),
                transform: `translateY(${Math.max(0, (0.35 - progress) * 200)}px)`,
              }}>
                <img
                  src="/junoh/images/DSC_0039.webp"
                  alt="고교 졸업식 단체사진"
                  style={{ maxWidth: '90%', maxHeight: '50vh', borderRadius: '4px' }}
                />
                {progress > 0.35 && (
                  <span className="handwriting" style={{
                    position: 'absolute',
                    color: '#e94560',
                    fontSize: '1.2rem',
                    animation: 'fadeInUp 0.5s ease',
                  }}>
                    ← 이 녀석
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* 2-2: 야자실 짝궁 */}
        {progress >= 0.5 && (
          <div style={{ textAlign: 'center', color: '#333' }}>
            <TypeWriter text="야자실에서 옆자리에 앉았다." progress={progress} startAt={0.5} endAt={0.6} className="monologue" />
            <TypeWriter text="...매일 잤다." progress={progress} startAt={0.63} endAt={0.72} className="monologue" />
            {progress > 0.65 && (
              <div style={{
                marginTop: '2rem',
                opacity: Math.min(1, (progress - 0.65) * 5),
              }}>
                <Polaroid
                  src="/junoh/images/IMG_0319.webp"
                  alt="야자실에서 잠든 모습"
                  caption="쿨쿨..."
                  rotation={-3}
                  onClick={() => setShowToast(true)}
                />
              </div>
            )}
          </div>
        )}
      </div>

      <Toast
        message="야! 일어나!"
        visible={showToast}
        onClose={() => setShowToast(false)}
      />
    </section>
  )
}
```

- [ ] **Step 3: EasterEgg 컴포넌트 placeholder**

```jsx
// src/components/EasterEgg.jsx
import { useRef, useCallback } from 'react'

export function EasterEgg({ threshold = 5, onTrigger, children }) {
  const countRef = useRef(0)
  const timerRef = useRef(null)

  const handleClick = useCallback(() => {
    countRef.current++
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => { countRef.current = 0 }, 1000)
    if (countRef.current >= threshold) {
      onTrigger()
      countRef.current = 0
    }
  }, [threshold, onTrigger])

  return <div onClick={handleClick}>{children}</div>
}
```

- [ ] **Step 4: 브라우저에서 확인**

Expected: 세피아 톤 + 필름 그레인 + 졸업사진 + "← 이 녀석" + 잠자는 사진 클릭 시 토스트

- [ ] **Step 5: Commit**

```bash
git add src/sections/Section2HighSchool.jsx src/components/FilmGrain.jsx src/components/EasterEgg.jsx
git commit -m "feat: implement Section 2 high school flashback with film grain and easter egg"
```

---

### Task 13: Section 3 — 재회

**Files:**
- Modify: `src/sections/Section3Reunion.jsx`

- [ ] **Step 1: Section3Reunion 구현**

```jsx
// src/sections/Section3Reunion.jsx
import { useRef } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { TypeWriter } from '../components/TypeWriter'

export default function Section3Reunion() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef)

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        height: '300vh',
        background: `linear-gradient(to bottom, #16213e, #3498db)`,
        position: 'relative',
      }}
    >
      <div style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 2rem',
      }}>
        {/* 비행기 애니메이션 */}
        {progress > 0.02 && progress < 0.2 && (
          <div style={{
            position: 'absolute',
            fontSize: '2rem',
            left: `${(progress - 0.02) / 0.18 * 100}%`,
            top: '30%',
            transition: 'left 0.1s linear',
          }}>
            ✈️
          </div>
        )}

        <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <TypeWriter text="몇 년이 흘렀다." progress={progress} startAt={0.05} endAt={0.15} />
          <TypeWriter text="미국에서 돌아온 나는, 다시 준오 옆에 있었다." progress={progress} startAt={0.18} endAt={0.35} />

          {/* 사진들 */}
          {progress > 0.35 && (
            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginTop: '2rem',
              opacity: Math.min(1, (progress - 0.35) * 5),
            }}>
              <img
                src="/junoh/images/20211029_191015.webp"
                alt="둘이 식당에서"
                style={{
                  maxWidth: '45%',
                  borderRadius: '8px',
                  transform: `translateX(${Math.max(0, (0.45 - progress) * 300)}px)`,
                  transition: 'transform 0.3s ease-out',
                }}
              />
              <img
                src="/junoh/images/IMG_1886.webp"
                alt="당구장"
                style={{
                  maxWidth: '45%',
                  borderRadius: '8px',
                  transform: `rotate(${Math.min(0, (0.45 - progress) * 20)}deg)`,
                  transition: 'transform 0.3s ease-out',
                }}
              />
            </div>
          )}

          <TypeWriter text="같이 밥 먹고, 같이 당구 치고." progress={progress} startAt={0.5} endAt={0.65} />
          <TypeWriter text="...아, 이거 동거 아닌가?" progress={progress} startAt={0.7} endAt={0.82} />

          {/* 경고창 팝업 */}
          {progress > 0.85 && (
            <div style={{
              marginTop: '1.5rem',
              background: '#fff',
              color: '#333',
              padding: '16px 24px',
              borderRadius: '8px',
              border: '2px solid #f39c12',
              animation: 'fadeInUp 0.5s ease',
              fontSize: '1.1rem',
              fontWeight: 600,
            }}>
              ⚠️ 동거 시작
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: 확인 + Commit**

```bash
git add src/sections/Section3Reunion.jsx
git commit -m "feat: implement Section 3 reunion with airplane animation and warning popup"
```

---

### Task 14: Section 4 — 동거 4년

**Files:**
- Modify: `src/sections/Section4Living.jsx`

- [ ] **Step 1: Section4Living 구현**

```jsx
// src/sections/Section4Living.jsx
import { useRef, useState, useCallback } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { TypeWriter } from '../components/TypeWriter'
import { Polaroid } from '../components/Polaroid'
import { EasterEgg } from '../components/EasterEgg'
import { Toast } from '../components/Toast'

export default function Section4Living() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef)
  const [shakeScreen, setShakeScreen] = useState(false)
  const [showToast, setShowToast] = useState(false)

  const handleEasterEgg = useCallback(() => {
    setShakeScreen(true)
    setShowToast(true)
    setTimeout(() => setShakeScreen(false), 500)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        height: '500vh',
        background: `linear-gradient(to bottom, #f39c12, #e94560)`,
        position: 'relative',
      }}
    >
      <div style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 2rem',
        animation: shakeScreen ? 'shake 0.1s infinite' : 'none',
      }}>
        {/* 예능 자막 */}
        {progress > 0.02 && progress < 0.12 && (
          <div style={{
            position: 'absolute',
            top: '10%',
            background: '#fff',
            color: '#e94560',
            padding: '8px 24px',
            borderRadius: '4px',
            fontWeight: 800,
            fontSize: '1.3rem',
            boxShadow: '3px 3px 0 #333',
            transform: 'rotate(-2deg)',
          }}>
            동거생활 하이라이트
          </div>
        )}

        {/* 4-1: 잠버릇 컬렉션 */}
        {progress < 0.5 && (
          <div style={{ textAlign: 'center', color: '#333' }}>
            <TypeWriter text="함께 산 4년. 내가 가장 많이 본 건..." progress={progress} startAt={0.05} endAt={0.18} className="monologue" />

            <EasterEgg threshold={5} onTrigger={handleEasterEgg}>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                {progress > 0.18 && (
                  <Polaroid src="/junoh/images/IMG_0672.webp" alt="베개 안고 자는 모습" caption="월요일" rotation={-5} />
                )}
                {progress > 0.25 && (
                  <Polaroid src="/junoh/images/20200429_211817.webp" alt="바닥에서 자는 모습" caption="화요일" rotation={3} />
                )}
              </div>
            </EasterEgg>

            <TypeWriter text="...준오의 잠든 얼굴이었다." progress={progress} startAt={0.3} endAt={0.4} className="monologue" />
            <TypeWriter text="매일. 매일. 매일." progress={progress} startAt={0.42} endAt={0.48} className="monologue" />
          </div>
        )}

        {/* 4-2: 여행 */}
        {progress >= 0.5 && (
          <div style={{ textAlign: 'center', color: '#333' }}>
            <TypeWriter text="그래도 가끔은 깨어있었다." progress={progress} startAt={0.5} endAt={0.58} className="monologue" />

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
              {progress > 0.58 && (
                <img
                  src="/junoh/images/20221217_152102.webp"
                  alt="오사카성"
                  style={{
                    maxWidth: '45%',
                    borderRadius: '8px',
                    transform: `perspective(800px) rotateY(${Math.max(0, (0.65 - progress) * 40)}deg)`,
                    transition: 'transform 0.3s',
                  }}
                />
              )}
              {progress > 0.65 && (
                <img
                  src="/junoh/images/20241019_163828.webp"
                  alt="서울월드컵경기장"
                  style={{
                    maxWidth: '45%',
                    borderRadius: '8px',
                    opacity: Math.min(1, (progress - 0.65) * 5),
                  }}
                />
              )}
            </div>

            <TypeWriter text="오사카도 갔고, 넥슨 아이콘매치도 봤고." progress={progress} startAt={0.7} endAt={0.8} className="monologue" />
            <TypeWriter text="...근데 서울월드컵경기장에서 옆에 왜 여자가 있지?" progress={progress} startAt={0.83} endAt={0.95} className="monologue" />

            {/* 빨간 동그라미 + ❓ */}
            {progress > 0.9 && (
              <div style={{
                position: 'absolute',
                right: '20%',
                top: '40%',
                fontSize: '2rem',
                animation: 'fadeInUp 0.3s ease',
              }}>
                ❓
              </div>
            )}
          </div>
        )}
      </div>

      <Toast message="그만 자!!!" visible={showToast} onClose={() => setShowToast(false)} />
    </section>
  )
}
```

- [ ] **Step 2: 확인 + Commit**

```bash
git add src/sections/Section4Living.jsx
git commit -m "feat: implement Section 4 living together with polaroid gallery and easter egg"
```

---

## Chunk 3: Story Sections 5-8

### Task 15: GlassBreak + KakaoChat 컴포넌트

**Files:**
- Create: `src/components/GlassBreak.jsx`, `src/components/KakaoChat.jsx`

- [ ] **Step 1: KakaoChat 컴포넌트**

```jsx
// src/components/KakaoChat.jsx
import { useState, useEffect } from 'react'

export function KakaoChat({ messages, progress, startAt = 0, onClick }) {
  const visibleCount = Math.floor(
    messages.length * Math.max(0, Math.min(1, (progress - startAt) / 0.15))
  )

  return (
    <div
      onClick={onClick}
      style={{
        width: '280px',
        background: '#b2c7d9',
        borderRadius: '20px',
        padding: '20px 16px',
        margin: '0 auto',
        boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      {/* 상단 바 */}
      <div style={{
        textAlign: 'center',
        fontSize: '0.85rem',
        fontWeight: 600,
        color: '#333',
        marginBottom: '16px',
      }}>
        준오
      </div>

      {/* 메시지들 */}
      {messages.slice(0, visibleCount).map((msg, i) => (
        <div key={i} style={{
          display: 'flex',
          justifyContent: 'flex-start',
          marginBottom: '8px',
          animation: 'fadeInUp 0.3s ease',
        }}>
          <div style={{
            background: '#fff',
            padding: '8px 14px',
            borderRadius: '16px',
            borderTopLeftRadius: '4px',
            fontSize: '0.9rem',
            color: '#333',
            maxWidth: '80%',
          }}>
            {msg}
          </div>
        </div>
      ))}
    </div>
  )
}
```

- [ ] **Step 2: GlassBreak 컴포넌트 (2D Canvas)**

```jsx
// src/components/GlassBreak.jsx
import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'

export function GlassBreak({ active }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!active || !canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    // Draw crack lines
    const cracks = []
    const cx = canvas.width / 2
    const cy = canvas.height / 2

    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 / 12) * i + Math.random() * 0.3
      const length = 150 + Math.random() * 300
      cracks.push({
        x1: cx, y1: cy,
        x2: cx + Math.cos(angle) * length,
        y2: cy + Math.sin(angle) * length,
      })
    }

    // Animate cracks drawing
    let progress = 0
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'
      ctx.lineWidth = 2

      cracks.forEach(crack => {
        ctx.beginPath()
        ctx.moveTo(crack.x1, crack.y1)
        ctx.lineTo(
          crack.x1 + (crack.x2 - crack.x1) * progress,
          crack.y1 + (crack.y2 - crack.y1) * progress
        )
        ctx.stroke()
      })

      if (progress < 1) {
        progress += 0.05
        requestAnimationFrame(draw)
      }
    }
    draw()

    return () => { ctx.clearRect(0, 0, canvas.width, canvas.height) }
  }, [active])

  if (!active) return null

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 20,
        pointerEvents: 'none',
      }}
    />
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/KakaoChat.jsx src/components/GlassBreak.jsx
git commit -m "feat: add KakaoChat and GlassBreak effect components"
```

---

### Task 16: Section 5 — 배신의 청첩장

**Files:**
- Modify: `src/sections/Section5Betrayal.jsx`

- [ ] **Step 1: Section5Betrayal 구현**

```jsx
// src/sections/Section5Betrayal.jsx
import { useRef, useState } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { TypeWriter } from '../components/TypeWriter'
import { KakaoChat } from '../components/KakaoChat'
import { GlassBreak } from '../components/GlassBreak'
import { Toast } from '../components/Toast'

export default function Section5Betrayal() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef)
  const [showToast, setShowToast] = useState(false)

  const glassActive = progress > 0.25 && progress < 0.6

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        height: '400vh',
        background: `linear-gradient(to bottom, #2c3e50, #e94560)`,
        position: 'relative',
      }}
    >
      <div style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 2rem',
      }}>
        {/* 카톡 UI */}
        {progress < 0.4 && (
          <KakaoChat
            messages={['창덕아', '나 결혼한다']}
            progress={progress}
            startAt={0.05}
            onClick={() => setShowToast(true)}
          />
        )}

        <GlassBreak active={glassActive} />

        {/* "...뭐?" */}
        {progress > 0.3 && progress < 0.45 && (
          <p className="monologue" style={{
            fontSize: 'var(--font-size-2xl)',
            marginTop: '2rem',
            animation: 'fadeInUp 0.5s ease',
          }}>
            ...뭐?
          </p>
        )}

        {/* 브이 셀카 흑백 + X */}
        {progress > 0.4 && progress < 0.7 && (
          <div style={{ position: 'relative', marginTop: '1.5rem' }}>
            <img
              src="/junoh/images/IMG_2152.webp"
              alt="브이 셀카"
              style={{
                maxWidth: '250px',
                borderRadius: '8px',
                filter: 'grayscale(100%)',
                opacity: Math.min(1, (progress - 0.4) * 5),
              }}
            />
            {progress > 0.48 && (
              <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                <line x1="10%" y1="10%" x2="90%" y2="90%" stroke="#e94560" strokeWidth="3" opacity="0.7" />
                <line x1="90%" y1="10%" x2="10%" y2="90%" stroke="#e94560" strokeWidth="3" opacity="0.7" />
              </svg>
            )}
          </div>
        )}

        {/* 독백 */}
        {progress > 0.55 && (
          <div style={{
            textAlign: 'center',
            animation: progress > 0.55 && progress < 0.75 ? 'shake 0.15s infinite' : 'none',
          }}>
            <TypeWriter text="4년 동안 같이 살아놓고." progress={progress} startAt={0.55} endAt={0.62} />
            <TypeWriter text="밥도 같이 먹어놓고." progress={progress} startAt={0.63} endAt={0.68} />
            <TypeWriter text="당구도 같이 치어놓고." progress={progress} startAt={0.69} endAt={0.75} />
          </div>
        )}

        {/* 희래 reveal */}
        {progress > 0.78 && (
          <div style={{ textAlign: 'center' }}>
            <TypeWriter text="...서울월드컵경기장에 있던 그 여자, 김희래였다." progress={progress} startAt={0.78} endAt={0.92} />
            {progress > 0.88 && (
              <div style={{ position: 'relative', marginTop: '1.5rem' }}>
                <img
                  src="/junoh/images/20241019_163828.webp"
                  alt="서울월드컵경기장"
                  style={{
                    maxWidth: '300px',
                    borderRadius: '8px',
                    filter: 'grayscale(80%)',
                  }}
                />
                {/* 희래만 컬러: CSS clip-path로 구현 가능하지만, 간단히 오버레이로 처리 */}
              </div>
            )}
          </div>
        )}
      </div>

      <Toast message="읽씹할 수 없습니다" visible={showToast} onClose={() => setShowToast(false)} />
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/sections/Section5Betrayal.jsx
git commit -m "feat: implement Section 5 betrayal with KakaoChat and glass break effect"
```

---

### Task 17: Section 6 — 진심

**Files:**
- Modify: `src/sections/Section6Truth.jsx`

- [ ] **Step 1: Section6Truth 구현**

```jsx
// src/sections/Section6Truth.jsx
import { useRef } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { TypeWriter } from '../components/TypeWriter'
import { ParticleCanvas } from '../components/ParticleCanvas'

export default function Section6Truth() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef)

  // Color interpolation: deep blue → gold
  const bgColor = progress < 0.5
    ? '#16213e'
    : `rgb(${Math.round(22 + (243 - 22) * (progress - 0.5) * 2)}, ${Math.round(33 + (156 - 33) * (progress - 0.5) * 2)}, ${Math.round(62 + (18 - 62) * (progress - 0.5) * 2)})`

  const particleMode = progress < 0.6 ? 'stars' : 'fireflies'

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        height: '400vh',
        background: bgColor,
        position: 'relative',
        transition: 'background 1.2s ease',
      }}
    >
      <ParticleCanvas mode={particleMode} count={150} />

      <div style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 2rem',
      }}>
        {/* 뒷모습 사진 */}
        {progress < 0.3 && (
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url(/junoh/images/IMG_1827.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: `blur(${Math.max(0, (0.15 - progress) * 50)}px)`,
            opacity: Math.min(0.6, progress * 3),
          }} />
        )}

        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <TypeWriter text="사실 알고 있었다." progress={progress} startAt={0.05} endAt={0.15} />
          <TypeWriter text="준오가 웃는 이유가 나 때문이 아니라는 걸." progress={progress} startAt={0.18} endAt={0.3} />

          <TypeWriter text="야자실에서 잠든 네 옆에서," progress={progress} startAt={0.35} endAt={0.43} />
          <TypeWriter text="미국에서 돌아와 다시 네 옆에 앉았을 때," progress={progress} startAt={0.45} endAt={0.55} />
          <TypeWriter text="새벽에 네 잠버릇을 피하며 누워있을 때도," progress={progress} startAt={0.57} endAt={0.67} />

          <TypeWriter text="나는 그냥... 네 옆에 있는 게 좋았다." progress={progress} startAt={0.72} endAt={0.82} />

          {/* 정자 사진 */}
          {progress > 0.75 && (
            <div style={{
              marginTop: '2rem',
              opacity: Math.min(1, (progress - 0.75) * 5),
            }}>
              <img
                src="/junoh/images/IMG_5010.webp"
                alt="정자에서 혼자"
                style={{ maxWidth: '80%', maxHeight: '40vh', borderRadius: '8px' }}
              />
            </div>
          )}

          <TypeWriter text="근데 이제 네 옆자리는 다른 사람 거다." progress={progress} startAt={0.85} endAt={0.92} />
          <div style={{ animation: progress > 0.92 ? 'shake 0.3s ease 1' : 'none' }}>
            <TypeWriter text="...축하한다, 이 나쁜 놈아." progress={progress} startAt={0.93} endAt={0.99} />
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/sections/Section6Truth.jsx
git commit -m "feat: implement Section 6 emotional truth with particle transition"
```

---

### Task 18: Section 7 — 축하 청첩장 (서브 컴포넌트 포함)

**Files:**
- Modify: `src/sections/Section7Wedding.jsx`
- Create: `src/sections/Section7Wedding/CountdownTimer.jsx`, `Greeting.jsx`, `AccountInfo.jsx`, `LocationMap.jsx`, `Gallery.jsx`

- [ ] **Step 1: CountdownTimer**

```jsx
// src/sections/Section7Wedding/CountdownTimer.jsx
import { useState, useEffect } from 'react'
import { getDday, formatCountdown } from '../../utils/date'
import { wedding } from '../../data/wedding'

export function CountdownTimer() {
  const [dday, setDday] = useState(() => getDday(wedding.date))

  useEffect(() => {
    const timer = setInterval(() => setDday(getDday(wedding.date)), 60000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div style={{ textAlign: 'center', margin: '2rem 0' }}>
      <p style={{ fontSize: 'var(--font-size-xl)', fontWeight: 300 }}>
        {formatCountdown(dday)}
      </p>
      <p style={{ fontSize: '0.9rem', color: '#999', marginTop: '0.5rem' }}>
        2026년 5월 23일 토요일 오후 2시 20분
      </p>
    </div>
  )
}
```

- [ ] **Step 2: Greeting**

```jsx
// src/sections/Section7Wedding/Greeting.jsx
import { wedding } from '../../data/wedding'

export function Greeting() {
  return (
    <div style={{ textAlign: 'center', margin: '2rem 0', padding: '0 1rem' }}>
      {wedding.greeting.map((line, i) => (
        <p key={i} className="monologue" style={{
          color: '#333',
          marginBottom: '1rem',
          fontSize: 'var(--font-size-base)',
        }}>
          {line}
        </p>
      ))}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '3rem',
        marginTop: '2rem',
        fontSize: '0.95rem',
        color: '#555',
      }}>
        <div>
          <p>{wedding.groom.parents[0].name} · {wedding.groom.parents[1].name}의 아들 <strong>준오</strong></p>
        </div>
        <div>
          <p>{wedding.bride.parents[0].name} · {wedding.bride.parents[1].name}의 딸 <strong>희래</strong></p>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 3: AccountInfo**

```jsx
// src/sections/Section7Wedding/AccountInfo.jsx
import { useState } from 'react'
import { wedding } from '../../data/wedding'
import { copyToClipboard } from '../../utils/clipboard'
import { Toast } from '../../components/Toast'

function AccountRow({ bank, number, holder }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await copyToClipboard(number)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 0',
      borderBottom: '1px solid #eee',
      fontSize: '0.9rem',
      color: '#333',
    }}>
      <div>
        <span style={{ color: '#888' }}>{bank}</span>
        <br />
        <span>{number} ({holder})</span>
      </div>
      <button
        onClick={handleCopy}
        style={{
          background: copied ? '#4CAF50' : '#f39c12',
          color: '#fff',
          border: 'none',
          padding: '6px 14px',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '0.8rem',
        }}
      >
        {copied ? '복사됨' : '복사'}
      </button>
    </div>
  )
}

export function AccountInfo() {
  const [tab, setTab] = useState('groom')

  const accounts = tab === 'groom'
    ? [
        ...wedding.groom.accounts.map(a => ({ ...a })),
        ...wedding.groom.parents.map(p => ({ bank: p.bank, number: p.number, holder: p.name })),
      ]
    : [
        ...wedding.bride.accounts.map(a => ({ ...a })),
        ...wedding.bride.parents.map(p => ({ bank: p.bank, number: p.number, holder: p.name })),
      ]

  return (
    <div style={{ margin: '2rem 0', padding: '0 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <button
          onClick={() => setTab('groom')}
          style={{
            padding: '8px 24px',
            borderRadius: '20px',
            border: 'none',
            background: tab === 'groom' ? '#339999' : '#eee',
            color: tab === 'groom' ? '#fff' : '#666',
            cursor: 'pointer',
          }}
        >
          신랑측
        </button>
        <button
          onClick={() => setTab('bride')}
          style={{
            padding: '8px 24px',
            borderRadius: '20px',
            border: 'none',
            background: tab === 'bride' ? '#E88A8A' : '#eee',
            color: tab === 'bride' ? '#fff' : '#666',
            cursor: 'pointer',
          }}
        >
          신부측
        </button>
      </div>
      {accounts.map((a, i) => (
        <AccountRow key={`${tab}-${i}`} {...a} />
      ))}
    </div>
  )
}
```

- [ ] **Step 4: LocationMap**

```jsx
// src/sections/Section7Wedding/LocationMap.jsx
import { wedding } from '../../data/wedding'

export function LocationMap() {
  return (
    <div style={{ margin: '2rem 0', padding: '0 1rem' }}>
      <h3 style={{ textAlign: 'center', color: '#333', marginBottom: '1rem', fontSize: '1.1rem' }}>
        오시는 길
      </h3>

      {/* 지도 iframe */}
      <div style={{ borderRadius: '8px', overflow: 'hidden', marginBottom: '1.5rem' }}>
        <iframe
          src="https://map.kakao.com/link/map/테라리움서울,37.6419,127.0716"
          width="100%"
          height="250"
          style={{ border: 'none' }}
          title="결혼식 장소 지도"
          loading="lazy"
        />
      </div>

      <div style={{ fontSize: '0.9rem', color: '#555', lineHeight: 1.8 }}>
        <p><strong>🚇 지하철:</strong> {wedding.transport.subway}</p>
        <p><strong>🚌 버스:</strong> {wedding.transport.bus.join(', ')}</p>
        <p><strong>🚗 자가용:</strong> {wedding.transport.car}</p>
        <p><strong>🅿️ 주차:</strong> {wedding.transport.parking.join(', ')}</p>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', justifyContent: 'center' }}>
        <a
          href="https://map.kakao.com/link/to/테라리움서울,37.6419,127.0716"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: '10px 20px',
            background: '#FEE500',
            color: '#333',
            borderRadius: '8px',
            textDecoration: 'none',
            fontSize: '0.9rem',
            fontWeight: 600,
          }}
        >
          카카오맵
        </a>
        <a
          href="https://map.naver.com/v5/search/테라리움서울"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: '10px 20px',
            background: '#1EC800',
            color: '#fff',
            borderRadius: '8px',
            textDecoration: 'none',
            fontSize: '0.9rem',
            fontWeight: 600,
          }}
        >
          네이버지도
        </a>
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Gallery (간단 라이트박스)**

```jsx
// src/sections/Section7Wedding/Gallery.jsx
import { useState } from 'react'

const photos = [
  '/junoh/images/IMG_2152.webp',
  '/junoh/images/IMG_3610.webp',
  '/junoh/images/20221217_152102.webp',
  '/junoh/images/20241019_163828.webp',
  '/junoh/images/IMG_5010.webp',
  '/junoh/images/IMG_1827.webp',
]

export function Gallery() {
  const [selected, setSelected] = useState(null)

  return (
    <div style={{ margin: '2rem 0' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '4px',
        padding: '0 1rem',
      }}>
        {photos.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`갤러리 ${i + 1}`}
            onClick={() => setSelected(i)}
            style={{
              width: '100%',
              aspectRatio: '1',
              objectFit: 'cover',
              cursor: 'pointer',
              borderRadius: '2px',
            }}
            loading="lazy"
          />
        ))}
      </div>

      {/* Lightbox */}
      {selected !== null && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.9)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <img
            src={photos[selected]}
            alt="확대 사진"
            style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain' }}
          />
          {/* 좌우 네비게이션 */}
          <button
            onClick={(e) => { e.stopPropagation(); setSelected((selected - 1 + photos.length) % photos.length) }}
            style={{ position: 'absolute', left: '1rem', fontSize: '2rem', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
          >
            ‹
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setSelected((selected + 1) % photos.length) }}
            style={{ position: 'absolute', right: '1rem', fontSize: '2rem', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
          >
            ›
          </button>
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 6: Section7Wedding 메인 컴포넌트**

```jsx
// src/sections/Section7Wedding.jsx
import { useRef } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { TypeWriter } from '../components/TypeWriter'
import { ParticleCanvas } from '../components/ParticleCanvas'
import { CountdownTimer } from './Section7Wedding/CountdownTimer'
import { Greeting } from './Section7Wedding/Greeting'
import { AccountInfo } from './Section7Wedding/AccountInfo'
import { LocationMap } from './Section7Wedding/LocationMap'
import { Gallery } from './Section7Wedding/Gallery'

export default function Section7Wedding() {
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef)

  const lines = [
    { text: '준오야.', start: 0.02, end: 0.05 },
    { text: '4년 동안 네 잠버릇이랑 싸우느라 고생 많았다.', start: 0.06, end: 0.12 },
    { text: '...이제 그건 희래 몫이다.', start: 0.13, end: 0.18 },
    { text: '솔직히 아직도 네가 좋다.', start: 0.2, end: 0.25 },
    { text: '근데 네가 웃는 얼굴이 더 좋으니까.', start: 0.26, end: 0.32 },
    { text: '희래가 널 웃게 해준다면, 뭐... 보내줄 수 있다.', start: 0.33, end: 0.4 },
    { text: '행복해라, 박준오.', start: 0.42, end: 0.47 },
    { text: '아니, 행복해라, 박준오 ♥ 김희래.', start: 0.48, end: 0.55 },
  ]

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        minHeight: '100vh',
        background: `linear-gradient(to bottom, #f39c12, #ffecd2)`,
        position: 'relative',
        paddingBottom: '4rem',
      }}
    >
      <ParticleCanvas mode="petals" count={80} direction="down" />

      <div style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: '480px',
        margin: '0 auto',
        padding: '4rem 1.5rem',
      }}>
        {/* 스토리 문구 */}
        <div style={{ textAlign: 'center', marginBottom: '3rem', color: '#333' }}>
          {lines.map((line, i) => (
            <TypeWriter key={i} text={line.text} progress={progress} startAt={line.start} endAt={line.end} className="monologue" />
          ))}
        </div>

        {/* 이름 (SVG stroke animation은 추후 구현, 일단 텍스트) */}
        <h2 style={{
          textAlign: 'center',
          fontSize: 'var(--font-size-2xl)',
          fontWeight: 300,
          color: '#333',
          margin: '2rem 0',
        }}>
          박준오 ♥ 김희래
        </h2>

        {/* 단체사진 */}
        <div style={{ textAlign: 'center', margin: '2rem 0' }}>
          <img
            src="/junoh/images/IMG_3610.webp"
            alt="단체사진"
            style={{
              maxWidth: '100%',
              borderRadius: '8px',
              border: '8px solid #fff',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            }}
          />
        </div>

        {/* 실제 청첩장 기능들 */}
        <CountdownTimer />
        <hr style={{ border: 'none', borderTop: '1px solid #e0d5c5', margin: '2rem 0' }} />
        <Greeting />
        <hr style={{ border: 'none', borderTop: '1px solid #e0d5c5', margin: '2rem 0' }} />
        <Gallery />
        <hr style={{ border: 'none', borderTop: '1px solid #e0d5c5', margin: '2rem 0' }} />
        <AccountInfo />
        <hr style={{ border: 'none', borderTop: '1px solid #e0d5c5', margin: '2rem 0' }} />
        <LocationMap />
      </div>
    </section>
  )
}
```

- [ ] **Step 7: Section7Wedding 서브디렉토리 생성 확인**

```bash
mkdir -p src/sections/Section7Wedding
```

- [ ] **Step 8: Commit**

```bash
git add src/sections/Section7Wedding.jsx src/sections/Section7Wedding/
git commit -m "feat: implement Section 7 wedding celebration with all functional sub-components"
```

---

### Task 19: Section 8 — 크레딧

**Files:**
- Modify: `src/sections/Section8Credits.jsx`

- [ ] **Step 1: Section8Credits 구현**

```jsx
// src/sections/Section8Credits.jsx
import { useRef, useState, useEffect } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { ParticleCanvas } from '../components/ParticleCanvas'
import { wedding } from '../data/wedding'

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

  // Cookie scene: 3 seconds after credits end
  useEffect(() => {
    if (progress > 0.95) {
      const timer = setTimeout(() => setShowCookie(true), 3000)
      return () => clearTimeout(timer)
    } else {
      setShowCookie(false)
    }
  }, [progress > 0.95])

  return (
    <section
      ref={sectionRef}
      className="section"
      style={{
        height: '300vh',
        background: '#1a1a2e',
        position: 'relative',
      }}
    >
      <ParticleCanvas mode="stars" direction="up" count={150} />

      <div style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 2rem',
      }}>
        {/* Credits scroll */}
        <div style={{
          transform: `translateY(${(1 - progress) * 100}%)`,
          textAlign: 'center',
          transition: 'transform 0.1s linear',
        }}>
          {credits.map((credit, i) => (
            <div key={i} style={{ marginBottom: '2rem' }}>
              <p style={{ color: '#888', fontSize: '0.85rem', letterSpacing: '0.1em' }}>{credit.role}</p>
              <p style={{ color: '#fff', fontSize: '1.1rem', marginTop: '0.3rem' }}>{credit.name}</p>
            </div>
          ))}

          <div style={{ marginTop: '3rem' }}>
            {disclaimer.map((line, i) => (
              <p key={i} style={{ color: '#666', fontSize: '0.9rem', fontStyle: 'italic' }}>{line}</p>
            ))}
          </div>

          {/* 공유 버튼 */}
          {progress > 0.7 && (
            <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({ title: '준오를 짝사랑한 남자의 마지막 고백', url: window.location.href })
                  }
                }}
                style={{
                  padding: '12px 24px',
                  background: '#FEE500',
                  color: '#333',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                공유하기
              </button>
              <a
                href={wedding.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '12px 24px',
                  background: 'rgba(255,255,255,0.1)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: 600,
                }}
              >
                원본 청첩장
              </a>
            </div>
          )}
        </div>

        {/* Cookie scene */}
        {showCookie && (
          <p className="monologue" style={{
            position: 'absolute',
            bottom: '2rem',
            animation: 'fadeInUp 1s ease',
            color: '#888',
            fontSize: '0.95rem',
          }}>
            ...다음 생엔 내가 먼저 고백할게.
          </p>
        )}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/sections/Section8Credits.jsx
git commit -m "feat: implement Section 8 credits with cookie scene and share buttons"
```

---

## Chunk 4: Firebase Guestbook + Polish + Deploy

### Task 20: Firebase Guestbook

**Files:**
- Create: `src/firebase.js`, `src/sections/Section7Wedding/Guestbook.jsx`

- [ ] **Step 1: Firebase 설정 파일**

```js
// src/firebase.js
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  // TODO: 실제 Firebase 프로젝트 설정으로 교체
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
```

- [ ] **Step 2: Guestbook 컴포넌트**

```jsx
// src/sections/Section7Wedding/Guestbook.jsx
import { useState, useEffect } from 'react'
import { db } from '../../firebase'
import { collection, addDoc, onSnapshot, deleteDoc, doc, query, orderBy, serverTimestamp } from 'firebase/firestore'

export function Guestbook() {
  const [messages, setMessages] = useState([])
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const q = query(collection(db, 'guestbook'), orderBy('createdAt', 'desc'))
    const unsub = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
    }, () => {
      // Firestore offline fallback
      setMessages([])
    })
    return unsub
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !text.trim() || !password.trim()) return
    setSubmitting(true)
    try {
      await addDoc(collection(db, 'guestbook'), {
        name: name.trim(),
        text: text.trim(),
        password: password.trim(), // In production, hash this
        createdAt: serverTimestamp(),
      })
      setName('')
      setText('')
      setPassword('')
    } catch (err) {
      console.error('Failed to post message:', err)
    }
    setSubmitting(false)
  }

  const handleDelete = async (id, storedPassword) => {
    const input = prompt('비밀번호를 입력하세요')
    if (input === storedPassword) {
      await deleteDoc(doc(db, 'guestbook', id))
    } else {
      alert('비밀번호가 일치하지 않습니다')
    }
  }

  return (
    <div style={{ margin: '2rem 0', padding: '0 1rem' }}>
      <h3 style={{ textAlign: 'center', color: '#333', marginBottom: '1rem' }}>방명록</h3>

      <form onSubmit={handleSubmit} style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="이름"
            maxLength={20}
            style={{ flex: 1, padding: '8px 12px', borderRadius: '4px', border: '1px solid #ddd', fontSize: '0.9rem' }}
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호"
            type="password"
            maxLength={20}
            style={{ flex: 1, padding: '8px 12px', borderRadius: '4px', border: '1px solid #ddd', fontSize: '0.9rem' }}
          />
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="축하 메시지를 남겨주세요"
            maxLength={200}
            style={{ flex: 1, padding: '8px 12px', borderRadius: '4px', border: '1px solid #ddd', fontSize: '0.9rem' }}
          />
          <button
            type="submit"
            disabled={submitting}
            style={{
              padding: '8px 16px',
              background: '#f39c12',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '0.9rem',
            }}
          >
            등록
          </button>
        </div>
      </form>

      <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
        {messages.map((msg) => (
          <div key={msg.id} style={{
            padding: '12px',
            borderBottom: '1px solid #eee',
            fontSize: '0.9rem',
            color: '#333',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>{msg.name}</strong>
              <button
                onClick={() => handleDelete(msg.id, msg.password)}
                style={{ background: 'none', border: 'none', color: '#ccc', cursor: 'pointer', fontSize: '0.8rem' }}
              >
                삭제
              </button>
            </div>
            <p style={{ marginTop: '4px' }}>{msg.text}</p>
          </div>
        ))}
        {messages.length === 0 && (
          <p style={{ textAlign: 'center', color: '#aaa', padding: '2rem 0' }}>
            첫 번째 축하 메시지를 남겨주세요!
          </p>
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Section7Wedding에 Guestbook import 추가**

Section7Wedding.jsx의 import 섹션에 추가:
```js
import { Guestbook } from './Section7Wedding/Guestbook'
```

LocationMap 아래에 추가:
```jsx
<hr style={{ border: 'none', borderTop: '1px solid #e0d5c5', margin: '2rem 0' }} />
<Guestbook />
```

- [ ] **Step 4: .env.example 생성**

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

- [ ] **Step 5: Commit**

```bash
git add src/firebase.js src/sections/Section7Wedding/Guestbook.jsx src/sections/Section7Wedding.jsx .env.example
git commit -m "feat: add Firebase guestbook with anonymous write and password-based delete"
```

---

### Task 21: OG 태그 + index.html 메타

**Files:**
- Modify: `index.html`

- [ ] **Step 1: index.html에 메타 태그 추가**

```html
<!-- index.html <head> 안에 추가 -->
<meta property="og:title" content="준오를 짝사랑한 남자의 마지막 고백" />
<meta property="og:description" content="10년간 짝사랑한 친구가 결혼한다. 이건 그 녀석에게 보내는 마지막 이야기." />
<meta property="og:image" content="https://YOUR_GITHUB_USERNAME.github.io/junoh/og-image.png" />
<meta property="og:type" content="website" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>준오를 짝사랑한 남자의 마지막 고백</title>
```

Note: og:image URL은 GitHub Pages 배포 후 실제 URL로 교체 필요.

- [ ] **Step 2: Commit**

```bash
git add index.html
git commit -m "feat: add OG tags and meta for KakaoTalk sharing"
```

---

### Task 22: Audio placeholder 파일 + 구조

**Files:**
- Create: `public/audio/` directory with placeholder README

- [ ] **Step 1: 오디오 디렉토리 + README**

```bash
mkdir -p public/audio
```

```markdown
// public/audio/README.md
# Audio Assets

## BGM (각 1MB 이하, MP3 128kbps)
- `bgm-piano.mp3` — 잔잔한 피아노 (섹션 1, 2, 6)
- `bgm-city.mp3` — 도시 앰비언스 (섹션 3)
- `bgm-upbeat.mp3` — 경쾌한 곡 (섹션 4)
- `bgm-wedding.mp3` — 밝은 웨딩 음악 (섹션 7)
- `bgm-ending.mp3` — 잔잔한 엔딩곡 (섹션 8)

## SFX Sprite
- `sfx-sprite.mp3` — 모든 효과음을 하나의 파일로 합친 것

Sources: Pixabay Audio, Freesound.org (royalty-free)
```

- [ ] **Step 2: Commit**

```bash
git add public/audio/
git commit -m "docs: add audio asset directory structure and sourcing guide"
```

---

### Task 23: GitHub Pages 배포 설정

**Files:**
- Modify: `package.json` (deploy script)
- Create: `.github/workflows/deploy.yml`

- [ ] **Step 1: gh-pages 설치**

```bash
npm install -D gh-pages
```

- [ ] **Step 2: package.json에 deploy 스크립트 추가**

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "deploy": "vite build && gh-pages -d dist"
  }
}
```

- [ ] **Step 3: GitHub Actions workflow 작성**

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/configure-pages@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - uses: actions/deploy-pages@v4
```

- [ ] **Step 4: vite.config.js base path가 '/junoh/'인지 확인**

이미 Task 1에서 설정됨.

- [ ] **Step 5: Commit**

```bash
git add package.json .github/workflows/deploy.yml
git commit -m "ci: add GitHub Pages deployment workflow"
```

---

### Task 24: AudioProvider Context로 오디오 공유

**Files:**
- Create: `src/contexts/AudioContext.jsx`
- Modify: `src/App.jsx`

- [ ] **Step 1: AudioProvider 작성**

```jsx
// src/contexts/AudioContext.jsx
import { createContext, useContext } from 'react'
import { useAudio } from '../hooks/useAudio'

const AudioCtx = createContext(null)

export function AudioProvider({ children }) {
  const audio = useAudio()
  return <AudioCtx.Provider value={audio}>{children}</AudioCtx.Provider>
}

export function useAudioContext() {
  const ctx = useContext(AudioCtx)
  if (!ctx) throw new Error('useAudioContext must be used within AudioProvider')
  return ctx
}
```

- [ ] **Step 2: App.jsx에서 AudioProvider 래핑 + EntryGate에서 init 호출**

App.jsx에서:
```jsx
import { AudioProvider } from './contexts/AudioContext'
// ... wrap return in <AudioProvider>
```

EntryGate onEnter에서:
```jsx
const { init } = useAudioContext()
const handleEnter = () => { init(); onEnter() }
```

- [ ] **Step 3: MuteButton에서 useAudioContext 사용하도록 수정**

- [ ] **Step 4: Commit**

```bash
git add src/contexts/ src/App.jsx src/components/MuteButton.jsx src/components/EntryGate.jsx
git commit -m "feat: add AudioProvider context for shared audio state"
```

---

### Task 25: 최종 통합 테스트 + 빌드 확인

- [ ] **Step 1: 전체 테스트 실행**

```bash
npm test
```

Expected: 모든 테스트 통과

- [ ] **Step 2: 프로덕션 빌드**

```bash
npm run build
```

Expected: `dist/` 생성, 에러 없음

- [ ] **Step 3: 프리뷰로 최종 확인**

```bash
npm run preview
```

Expected: 전체 8개 섹션 + 스크롤 + 애니메이션 동작

- [ ] **Step 4: 빌드 사이즈 확인**

```bash
du -sh dist/
ls -la dist/assets/
```

Expected: 초기 JS 번들 < 200KB (gzip 기준)

- [ ] **Step 5: Commit (빌드 아티팩트는 커밋하지 않음)**

```bash
git add -A
git commit -m "chore: final integration and build verification"
```

---

## Chunk 5: Missing Spec Items (Review Fixes)

### Task 26: AudioProvider를 Chunk 1로 이동 + 섹션별 오디오 통합

**Files:**
- Modify: `src/contexts/AudioContext.jsx` (Task 24에서 이동)
- Modify: 모든 섹션 파일

Note: Task 24의 AudioProvider는 Task 6 직후(Chunk 1)에 구현해야 함. 아래는 각 섹션에 오디오를 연결하는 작업.

- [ ] **Step 1: 각 섹션에 useAudioContext 연결**

각 섹션 컴포넌트에서 스크롤 진입 시 BGM/SFX 트리거:

```jsx
// 예시: Section1Opening.jsx에 추가
import { useAudioContext } from '../contexts/AudioContext'
import { useEffect } from 'react'

// 컴포넌트 내부:
const { playBgm, playSfx } = useAudioContext()

useEffect(() => {
  if (progress > 0.01 && progress < 0.05) playBgm('piano')
}, [progress])
```

섹션별 오디오 매핑:

| 섹션 | BGM 트리거 시점 | BGM 키 | SFX |
|------|----------------|--------|-----|
| 1 | progress > 0.01 | `piano` | — |
| 2 | progress > 0.01 | (계속 piano) | `pencil`, `snore` (progress > 0.65) |
| 3 | progress > 0.01 | `city` | `notification` (progress > 0.85) |
| 4 | progress > 0.01 | `upbeat` | `shutter` (progress > 0.18) , `dramatic` (progress > 0.9) |
| 5 | progress > 0.01 | `stopBgm()` | `glass` (progress > 0.25) |
| 6 | progress > 0.01 | `piano` | `wind` (progress > 0.85) |
| 7 | progress > 0.01 | `wedding` | `firework` (progress > 0.01) |
| 8 | progress > 0.01 | `ending` | `applause` (progress > 0.7) |

- [ ] **Step 2: Commit**

```bash
git add src/sections/ src/contexts/
git commit -m "feat: wire audio playback (BGM + SFX) into all sections"
```

---

### Task 27: 카카오톡 공유 (Kakao JavaScript SDK)

**Files:**
- Modify: `index.html`, `src/sections/Section8Credits.jsx`

- [ ] **Step 1: Kakao SDK 스크립트 추가 (index.html)**

```html
<script src="https://t1.kakaocdn.net/kakao_js_sdk/2.7.2/kakao.min.js"></script>
```

- [ ] **Step 2: Section8Credits에서 Kakao 공유 구현**

기존 `navigator.share` 버튼을 교체:

```jsx
const handleKakaoShare = () => {
  if (window.Kakao && !window.Kakao.isInitialized()) {
    window.Kakao.init(import.meta.env.VITE_KAKAO_APP_KEY)
  }
  window.Kakao.Share.sendDefault({
    objectType: 'feed',
    content: {
      title: '준오를 짝사랑한 남자의 마지막 고백',
      description: '10년간 짝사랑한 친구가 결혼한다. 이건 그 녀석에게 보내는 마지막 이야기.',
      imageUrl: 'https://YOUR_USERNAME.github.io/junoh/og-image.png',
      link: {
        mobileWebUrl: window.location.href,
        webUrl: window.location.href,
      },
    },
  })
}
```

- [ ] **Step 3: .env.example에 VITE_KAKAO_APP_KEY 추가**

- [ ] **Step 4: Commit**

```bash
git add index.html src/sections/Section8Credits.jsx .env.example
git commit -m "feat: add KakaoTalk share via Kakao JavaScript SDK"
```

---

### Task 28: SVG 서예 스트로크 애니메이션 (Section 7)

**Files:**
- Create: `src/components/CalligraphyNames.jsx`
- Modify: `src/sections/Section7Wedding.jsx`

- [ ] **Step 1: CalligraphyNames 컴포넌트**

```jsx
// src/components/CalligraphyNames.jsx
import { useEffect, useRef } from 'react'

export function CalligraphyNames() {
  const svgRef = useRef(null)

  useEffect(() => {
    if (!svgRef.current) return
    const paths = svgRef.current.querySelectorAll('path')
    paths.forEach((path, i) => {
      const length = path.getTotalLength()
      path.style.strokeDasharray = length
      path.style.strokeDashoffset = length
      path.style.animation = `drawStroke 2s ease ${i * 0.3}s forwards`
    })
  }, [])

  // Note: 실제 SVG 경로는 서예 폰트에서 추출하거나 직접 그려야 함.
  // 아래는 placeholder — 실제 구현 시 "박준오 ♥ 김희래" SVG path로 교체
  return (
    <svg ref={svgRef} viewBox="0 0 400 100" style={{ width: '100%', maxWidth: '400px', margin: '2rem auto', display: 'block' }}>
      <text
        x="50%" y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="none"
        stroke="#333"
        strokeWidth="1"
        fontSize="28"
        fontFamily="serif"
        style={{ strokeDasharray: 1000, strokeDashoffset: 1000, animation: 'drawStroke 3s ease forwards' }}
      >
        박준오 ♥ 김희래
      </text>
    </svg>
  )
}
```

- [ ] **Step 2: index.css에 drawStroke 키프레임 추가**

```css
@keyframes drawStroke {
  to { stroke-dashoffset: 0; }
}
```

- [ ] **Step 3: Section7Wedding에서 텍스트를 CalligraphyNames로 교체**

- [ ] **Step 4: Commit**

```bash
git add src/components/CalligraphyNames.jsx src/sections/Section7Wedding.jsx src/index.css
git commit -m "feat: add SVG stroke animation for wedding names calligraphy"
```

---

### Task 29: 누락된 시각 효과들

**Files:**
- Modify: 각 관련 섹션 파일

- [ ] **Step 1: Section 1→2 VHS 리와인드 전환 효과**

Section2HighSchool 상단에 VHS 전환 오버레이 추가:

```jsx
// progress < 0.08일 때 VHS 노이즈 바 + 색상 글리치 효과
{progress < 0.08 && (
  <div style={{
    position: 'absolute', inset: 0, zIndex: 30, pointerEvents: 'none',
    background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)',
    animation: 'vhsFlicker 0.1s infinite',
  }} />
)}
```

```css
@keyframes vhsFlicker {
  0% { opacity: 0.8; transform: translateY(0); }
  50% { opacity: 0.4; transform: translateY(-2px); }
  100% { opacity: 0.8; transform: translateY(1px); }
}
```

- [ ] **Step 2: Section 5 하트 파티클**

Section5Betrayal에서 progress > 0.88일 때:

```jsx
<ParticleCanvas mode="hearts" count={50} />
```

- [ ] **Step 3: Section 6 떠다니는 폴라로이드**

Section6Truth에서 progress 0.35~0.67 구간에 작은 폴라로이드들이 양 옆에 패럴랙스로 떠다님:

```jsx
{progress > 0.35 && progress < 0.7 && (
  <div style={{ position: 'absolute', left: '5%', top: `${30 + progress * 20}%`, opacity: 0.4, transform: 'rotate(-8deg) scale(0.4)' }}>
    <Polaroid src="/junoh/images/IMG_0319.webp" alt="야자실" />
  </div>
)}
```

- [ ] **Step 4: Section 4 빨간 동그라미 on 희래**

경기장 사진 위에 SVG 원 추가:

```jsx
{progress > 0.9 && (
  <svg style={{ position: 'absolute', right: '25%', top: '35%', width: '60px', height: '60px' }}>
    <circle cx="30" cy="30" r="25" fill="none" stroke="#e94560" strokeWidth="3" style={{ strokeDasharray: 157, strokeDashoffset: 157, animation: 'drawStroke 0.5s ease forwards' }} />
  </svg>
)}
```

- [ ] **Step 5: .env에 .gitignore 추가 확인**

`.gitignore`에 이미 `.env` 포함되어 있는지 확인. 안되어 있으면 추가.

- [ ] **Step 6: Commit**

```bash
git add src/sections/ src/index.css
git commit -m "feat: add missing visual effects (VHS, hearts, floating polaroids, red circle)"
```

---

### Task 30: Section7Wedding 파일 구조 정리

**Files:**
- Rename: `src/sections/Section7Wedding.jsx` → `src/sections/Section7Wedding/index.jsx`

- [ ] **Step 1: 디렉토리 구조 정리**

Section7Wedding.jsx를 Section7Wedding/index.jsx로 이동하여 서브 컴포넌트와 같은 디렉토리에 위치시킴:

```
src/sections/Section7Wedding/
├── index.jsx          # 메인 컴포넌트
├── CountdownTimer.jsx
├── Greeting.jsx
├── AccountInfo.jsx
├── LocationMap.jsx
├── Gallery.jsx
└── Guestbook.jsx
```

- [ ] **Step 2: App.jsx의 lazy import 경로 확인**

```jsx
const Section7Wedding = lazy(() => import('./sections/Section7Wedding'))
```

디렉토리의 index.jsx를 자동으로 찾으므로 변경 불필요.

- [ ] **Step 3: Commit**

```bash
git add src/sections/Section7Wedding/
git commit -m "refactor: reorganize Section7Wedding into directory with index.jsx"
```

---

## Summary

| Chunk | Tasks | Description |
|-------|-------|-------------|
| 1 | 1-10, 24 | 프로젝트 스캐폴드, 스타일, 데이터, 훅, 공통 컴포넌트, AudioProvider, 이미지 |
| 2 | 11-14 | 스토리 섹션 1-4 (오프닝, 고교, 재회, 동거) |
| 3 | 15-19 | 스토리 섹션 5-8 (배신, 진심, 축하, 크레딧) |
| 4 | 20-23 | Firebase 방명록, OG 태그, 오디오 에셋, 배포 |
| 5 | 25-30 | 오디오 통합, 카카오 공유, SVG 서예, 누락 효과, 파일 정리, 최종 빌드 |

**Implementation order:** Chunk 1 (infra + AudioProvider) → Chunks 2-3 (sections, can overlap) → Chunk 4 (Firebase, deploy) → Chunk 5 (polish + missing items).

**Note:** Task 24 (AudioProvider)는 Chunk 1의 Task 6 직후에 실행해야 섹션 구현 시 오디오 사용 가능.

**After implementation:** Source royalty-free audio files, create OG image (1200x630px), register Firebase project, register Kakao Developer app, set up GitHub repo + Pages.
