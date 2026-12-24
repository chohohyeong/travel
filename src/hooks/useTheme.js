import { useEffect, useState } from 'react'

const THEME_KEY = 'travel-planner-theme'

// 'light' | 'dark' | 'auto' 중 하나를 고르고, <html> 의 data-theme 으로 적용합니다.
// auto 는 기기(OS) 설정을 따라갑니다.
export function useTheme() {
  const [mode, setMode] = useState(() => localStorage.getItem(THEME_KEY) || 'auto')

  useEffect(() => {
    localStorage.setItem(THEME_KEY, mode)
    const media = window.matchMedia('(prefers-color-scheme: dark)')

    function apply() {
      const isDark = mode === 'dark' || (mode === 'auto' && media.matches)
      document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
    }

    apply()
    if (mode !== 'auto') return
    // 자동 모드에서는 기기 설정이 바뀌면 즉시 따라갑니다.
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [mode])

  return [mode, setMode]
}
