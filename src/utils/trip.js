import { PLACES } from '../data/places'

// 고유 id 만들기
export function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

// 빈 날짜(일차) 하나 만들기
export function createDay() {
  return { id: createId(), date: '', placeIds: [], expenses: [] }
}

// 숫자를 "12,000원" 형태로 바꾸기
export function formatWon(amount) {
  return `${Number(amount).toLocaleString('ko-KR')}원`
}

export function findPlace(id) {
  return PLACES.find((place) => place.id === id)
}

// 그날 담은 관광지의 예상 비용 합계
export function placeCost(day) {
  return day.placeIds.reduce((sum, id) => sum + (findPlace(id)?.cost ?? 0), 0)
}

// 그날 직접 입력한 경비 합계
export function expenseTotal(day) {
  return day.expenses.reduce((sum, expense) => sum + expense.amount, 0)
}

// 그날의 총 예상 경비
export function dayTotal(day) {
  return placeCost(day) + expenseTotal(day)
}
