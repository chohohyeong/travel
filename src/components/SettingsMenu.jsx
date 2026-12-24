// 햄버거 메뉴를 누르면 열리는 설정 패널입니다.
const THEME_OPTIONS = [
  { value: 'light', label: '☀️ 밝은 모드' },
  { value: 'dark', label: '🌙 다크 모드' },
  { value: 'auto', label: '🔄 자동 (기기 설정 따르기)' },
]

export default function SettingsMenu({ open, mode, onChange, onClose }) {
  if (!open) return null

  return (
    <div className="settings-backdrop" onClick={onClose}>
      <aside
        className="settings-panel"
        role="dialog"
        aria-label="설정"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="settings-head">
          <h2>설정</h2>
          <button className="ghost" onClick={onClose}>닫기</button>
        </div>

        <h3 className="settings-label">화면 모드</h3>
        <div className="theme-options">
          {THEME_OPTIONS.map((option) => (
            <button
              key={option.value}
              className="theme-option"
              aria-pressed={mode === option.value}
              onClick={() => onChange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </aside>
    </div>
  )
}
