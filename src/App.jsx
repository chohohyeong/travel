import { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { PLACES } from './data/places'
import PlaceCard from './components/PlaceCard'
import DayPanel from './components/DayPanel'
import BottomNav from './components/BottomNav'
import SummaryPanel from './components/SummaryPanel'
import RegionCarousel from './components/RegionCarousel'
import SettingsMenu from './components/SettingsMenu'
import Logo from './components/Logo'
import { useTheme } from './hooks/useTheme'
import { createDay, createId, dayTotal, formatWon } from './utils/trip'

const STORAGE_KEY = 'travel-planner-days'

export default function App() {
  // 날짜별 일정 전체가 LocalStorage 에 저장됩니다.
  const [days, setDays] = useLocalStorage(STORAGE_KEY, [createDay()])
  const [activeDayId, setActiveDayId] = useState(days[0]?.id)
  // 모바일 하단 메뉴에서 고른 화면 (places / schedule / expense / summary)
  const [tab, setTab] = useState('places')
  // 햄버거 메뉴(설정 패널) 열림 여부와 화면 모드(light / dark / auto)
  const [menuOpen, setMenuOpen] = useState(false)
  const [themeMode, setThemeMode] = useTheme()

  const activeDay = days.find((d) => d.id === activeDayId) ?? days[0]
  const activeIndex = days.findIndex((d) => d.id === activeDay.id)
  const grandTotal = days.reduce((sum, day) => sum + dayTotal(day), 0)

  // 특정 날짜 하나만 바꾸는 도우미 함수
  function updateDay(dayId, updater) {
    setDays((prev) => prev.map((d) => (d.id === dayId ? updater(d) : d)))
  }

  function addDay() {
    const newDay = createDay()
    setDays((prev) => [...prev, newDay])
    setActiveDayId(newDay.id)
  }

  function deleteDay(dayId) {
    if (days.length === 1) return alert('최소 1일은 남겨야 해요.')
    if (!confirm('이 날짜의 일정과 경비를 모두 삭제할까요?')) return
    const remaining = days.filter((d) => d.id !== dayId)
    setDays(remaining)
    if (activeDayId === dayId) setActiveDayId(remaining[0].id)
  }

  // 장소가 있으면 빼고, 없으면 담기
  function togglePlace(dayId, placeId) {
    updateDay(dayId, (d) => ({
      ...d,
      placeIds: d.placeIds.includes(placeId)
        ? d.placeIds.filter((id) => id !== placeId)
        : [...d.placeIds, placeId],
    }))
  }

  function addExpense(dayId, title, amount) {
    updateDay(dayId, (d) => ({
      ...d,
      expenses: [...d.expenses, { id: createId(), title, amount }],
    }))
  }

  function removeExpense(dayId, expenseId) {
    updateDay(dayId, (d) => ({
      ...d,
      expenses: d.expenses.filter((e) => e.id !== expenseId),
    }))
  }

  function resetAll() {
    if (!confirm('모든 일정과 경비를 지울까요? 되돌릴 수 없어요.')) return
    const fresh = createDay()
    setDays([fresh])
    setActiveDayId(fresh.id)
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <div className="title-row">
            <Logo size={40} />
            <h1>여행 플래너</h1>
            <button className="menu-btn" onClick={() => setMenuOpen(true)} aria-label="설정 메뉴 열기">☰</button>
          </div>
          <p>관광지를 골라 날짜별 일정과 경비를 짜보세요.</p>
        </div>
        <div className="summary">
          <span>총 예상 경비 ({days.length}일)</span>
          <strong>{formatWon(grandTotal)}</strong>
        </div>
      </header>

      <main className="layout" data-tab={tab}>
        <section className="places">
          <div className="section-head">
            <h2>관광지</h2>
            <p>담을 날짜: <strong>{activeIndex + 1}일차</strong></p>
          </div>
          <RegionCarousel places={PLACES} />
          <div className="card-grid">
            {PLACES.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                isAdded={activeDay.placeIds.includes(place.id)}
                onToggle={(placeId) => togglePlace(activeDay.id, placeId)}
              />
            ))}
          </div>
        </section>

        <section className="itinerary">
          <div className="section-head">
            <h2>내 여행 일정</h2>
            <div className="head-buttons">
              <button className="primary" onClick={addDay}>+ 날짜 추가</button>
              <button className="ghost" onClick={resetAll}>전체 초기화</button>
            </div>
          </div>
          {days.map((day, index) => (
            <DayPanel
              key={day.id}
              day={day}
              index={index}
              isActive={day.id === activeDay.id}
              canDelete={days.length > 1}
              onSelect={() => setActiveDayId(day.id)}
              onDelete={() => deleteDay(day.id)}
              onDateChange={(date) => updateDay(day.id, (d) => ({ ...d, date }))}
              onRemovePlace={(placeId) => togglePlace(day.id, placeId)}
              onAddExpense={(title, amount) => addExpense(day.id, title, amount)}
              onRemoveExpense={(expenseId) => removeExpense(day.id, expenseId)}
            />
          ))}
        </section>

        <SummaryPanel days={days} grandTotal={grandTotal} onReset={resetAll} />
      </main>

      <BottomNav tab={tab} onChange={setTab} />

      <SettingsMenu
        open={menuOpen}
        mode={themeMode}
        onChange={setThemeMode}
        onClose={() => setMenuOpen(false)}
      />
    </div>
  )
}
