import { useRef, useState } from 'react'
import { formatWon } from '../utils/trip'

// 지역별 추천 관광지를 가로로 넘겨 보는 슬라이더입니다.
// 손가락 터치는 브라우저 기본 스크롤로, PC는 마우스 드래그로 넘깁니다.
export default function RegionCarousel({ places }) {
  const regions = [...new Set(places.map((place) => place.region))]

  return (
    <div className="region-wrap">
      {regions.map((region) => (
        <RegionSlider
          key={region}
          region={region}
          places={places.filter((place) => place.region === region)}
        />
      ))}
    </div>
  )
}

function RegionSlider({ region, places }) {
  const listRef = useRef(null)
  const drag = useRef({ active: false, startX: 0, startLeft: 0 })
  const [dragging, setDragging] = useState(false)

  function handlePointerDown(e) {
    if (e.pointerType !== 'mouse') return
    drag.current = { active: true, startX: e.clientX, startLeft: listRef.current.scrollLeft }
    setDragging(true)
  }

  function handlePointerMove(e) {
    if (!drag.current.active) return
    listRef.current.scrollLeft = drag.current.startLeft - (e.clientX - drag.current.startX)
  }

  function stopDrag() {
    if (!drag.current.active) return
    drag.current.active = false
    setDragging(false)
  }

  return (
    <section className="region-block">
      <h3 className="region-title">{region} 추천 관광지</h3>
      <ul
        ref={listRef}
        className={`slider ${dragging ? 'dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDrag}
        onPointerLeave={stopDrag}
        onPointerCancel={stopDrag}
      >
        {places.map((place) => (
          <li key={place.id} className="slide">
            <div className="slide-emoji" aria-hidden="true">{place.emoji}</div>
            <strong>{place.name}</strong>
            <span>{place.description}</span>
            <span className="slide-cost">예상 {formatWon(place.cost)}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
