// 헤더 옆에 보이는 로고 마크입니다. 접힌 지도 + 핀 모양이며, 파비콘과 같은 디자인입니다.
export default function Logo({ size = 40 }) {
  return (
    <svg
      className="logo-mark"
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role="img"
      aria-label="여행 플래너 로고"
    >
      <rect width="200" height="200" rx="44" fill="#FFFFFF" fillOpacity="0.2" />
      <path d="M28 62 L72 48 L112 62 L152 48 L152 142 L112 156 L72 142 L28 156 Z" fill="#FFFFFF" />
      <path d="M72 48 L72 142 M112 62 L112 156" stroke="#FF6B6B" strokeWidth="3" fill="none" strokeDasharray="6 6" />
      <path d="M92 90 C92 76 112 76 112 90 C112 104 102 116 102 116 C102 116 92 104 92 90 Z" fill="#FF6B6B" />
      <circle cx="102" cy="90" r="5" fill="#FFFFFF" />
    </svg>
  )
}
