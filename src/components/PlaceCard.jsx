import { formatWon } from '../utils/trip'

// 관광지 하나를 보여주는 카드
export default function PlaceCard({ place, isAdded, onToggle }) {
  return (
    <article className={`place-card ${isAdded ? 'added' : ''}`}>
      <div className="place-emoji icon-chip" aria-hidden="true">{place.emoji}</div>
      <div className="place-body">
        <span className="badge">{place.category}</span>
        <h3>{place.name}</h3>
        <p>{place.description}</p>
        <p className="place-cost">예상 비용 {formatWon(place.cost)}</p>
      </div>
      <button
        className={isAdded ? 'ghost' : 'primary'}
        onClick={() => onToggle(place.id)}
      >
        {isAdded ? '✓ 담김 (빼기)' : '+ 일정에 담기'}
      </button>
    </article>
  )
}
