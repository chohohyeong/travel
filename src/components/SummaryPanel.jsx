import { dayTotal, formatWon } from '../utils/trip'

// 날짜별 장소 수와 경비를 한눈에 보여주는 요약 화면 (모바일 전용)
export default function SummaryPanel({ days, grandTotal, onReset }) {
  return (
    <section className="report">
      <h2>여행 요약</h2>
      {days.map((day, index) => (
        <div className="report-row" key={day.id}>
          <span>{index + 1}일차 {day.date || '(날짜 미정)'}</span>
          <span>장소 {day.placeIds.length}곳 · {formatWon(dayTotal(day))}</span>
        </div>
      ))}
      <div className="report-total">
        <span>총 예상 경비</span>
        <strong>{formatWon(grandTotal)}</strong>
      </div>
      <button className="ghost danger" onClick={onReset}>전체 초기화</button>
    </section>
  )
}
