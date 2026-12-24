import { useState } from 'react'
import { dayTotal, findPlace, formatWon } from '../utils/trip'

// 날짜(일차) 하나의 일정, 경비를 보여주고 고치는 패널
export default function DayPanel({
  day,
  index,
  isActive,
  canDelete,
  onSelect,
  onDelete,
  onDateChange,
  onRemovePlace,
  onAddExpense,
  onRemoveExpense,
}) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const value = Number(amount)
    if (!title.trim() || !value || value <= 0) return
    onAddExpense(title.trim(), value)
    setTitle('')
    setAmount('')
  }

  return (
    <section className={`day-panel ${isActive ? 'active' : ''}`}>
      <header className="day-header">
        <button className="day-title" onClick={onSelect}>
          {index + 1}일차 {isActive && <span className="badge">선택됨</span>}
        </button>
        <div className="day-actions">
          <input
            type="date"
            value={day.date}
            onChange={(e) => onDateChange(e.target.value)}
            aria-label={`${index + 1}일차 날짜`}
          />
          <button className="ghost danger" onClick={onDelete} disabled={!canDelete}>
            삭제
          </button>
        </div>
      </header>

      <div className="part part-places">
      <h4>방문 장소</h4>
      {day.placeIds.length === 0 ? (
        <p className="empty">아직 담긴 장소가 없어요. 관광지 카드에서 담아보세요.</p>
      ) : (
        <ul className="list">
          {day.placeIds.map((id) => {
            const place = findPlace(id)
            if (!place) return null
            return (
              <li key={id}>
                <span>{place.emoji} {place.name}</span>
                <span className="right">
                  {formatWon(place.cost)}
                  <button className="icon-btn" onClick={() => onRemovePlace(id)} aria-label="장소 빼기">✕</button>
                </span>
              </li>
            )
          })}
        </ul>
      )}

      </div>

      <div className="part part-expenses">
      <h4>추가 경비</h4>
      <form className="expense-form" onSubmit={handleSubmit}>
        <input
          placeholder="항목 (예: 점심)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          min="0"
          placeholder="금액"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button className="primary" type="submit">추가</button>
      </form>
      {day.expenses.length > 0 && (
        <ul className="list">
          {day.expenses.map((expense) => (
            <li key={expense.id}>
              <span>{expense.title}</span>
              <span className="right">
                {formatWon(expense.amount)}
                <button className="icon-btn" onClick={() => onRemoveExpense(expense.id)} aria-label="경비 삭제">✕</button>
              </span>
            </li>
          ))}
        </ul>
      )}

      </div>

      <footer className="day-total">
        이날 예상 경비 <strong>{formatWon(dayTotal(day))}</strong>
      </footer>
    </section>
  )
}
