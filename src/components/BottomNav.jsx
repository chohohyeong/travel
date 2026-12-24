// 모바일 하단 고정 메뉴: 누른 메뉴의 화면으로 바뀝니다.
const TABS = [
  { id: 'places', label: '관광지', icon: '🏝️' },
  { id: 'schedule', label: '일정', icon: '🗓️' },
  { id: 'expense', label: '경비', icon: '💰' },
  { id: 'summary', label: '요약', icon: '📊' },
]

export default function BottomNav({ tab, onChange }) {
  return (
    <nav className="bottom-nav" aria-label="화면 메뉴">
      {TABS.map((item) => {
        const isActive = tab === item.id
        return (
          <button
            key={item.id}
            type="button"
            className={isActive ? 'active' : ''}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onChange(item.id)}
          >
            <span className="nav-icon" aria-hidden="true">{item.icon}</span>
            {item.label}
          </button>
        )
      })}
    </nav>
  )
}
