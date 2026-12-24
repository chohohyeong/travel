# ✈️ 여행 플래너

React + Vite로 만든 여행 일정 계획 웹앱입니다.

## 기능
- 관광지를 카드 형태로 보고 원하는 곳을 일정에 담기
- 날짜(일차)별로 일정과 추가 경비 관리
- 일정과 경비는 브라우저 LocalStorage에 자동 저장
- 모바일에서도 보기 좋은 반응형 디자인

## 실행 방법
```bash
npm install
npm run dev
```

## GitHub Pages 배포
1. GitHub 저장소를 만들고 이 프로젝트를 `main` 브랜치에 푸시합니다.
2. 저장소의 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿉니다.
3. `main`에 푸시하면 `.github/workflows/deploy.yml`이 자동으로 빌드하고 배포합니다.
