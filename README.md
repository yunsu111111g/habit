# HabitLog - 대학생 습관추적 웹앱

HabitLog는 대학생들이 공부, 운동, 건강 등 개인적인 습관을 등록하고 관리할 수 있는 미니멀한 습관 추적 웹앱입니다. MVP(Minimum Viable Product) 버전으로, 모든 데이터는 브라우저의 `localStorage`에 안전하게 저장됩니다.

## 🚀 주요 기능

- **습관 생성**: 습관명, 카테고리(공부/건강 등), 주기, 메모, 시작일을 설정하여 새로운 습관을 등록할 수 있습니다.
- **습관 조회 및 필터**: 등록된 전체 습관을 카드 형태로 확인하며, 카테고리 및 완료 상태별로 필터링할 수 있습니다.
- **오늘 완료 체크**: 메인 화면에서 간편하게 오늘의 습관 달성 여부를 체크하고 취소할 수 있습니다.
- **연속 달성일(Streak) 표시**: 얼마나 오랫동안 습관을 유지했는지 시각적으로 보여줍니다.
- **습관 수정 및 삭제**: 등록된 습관의 정보를 수정하거나 필요 없는 습관을 삭제할 수 있습니다.
- **진행률 요약**: 오늘 전체 습관 중 몇 개를 완료했는지 실시간 달성률을 상단 요약 카드로 보여줍니다.

## 🛠 사용 기술

- **Frontend**: React, TypeScript, Vite
- **State Management**: Zustand (with Persist Middleware)
- **Styling**: Vanilla CSS (Modern Design System)
- **Deployment**: Vercel ready

## 🏃 실행 방법

1. 의존성 설치:
   ```bash
   npm install
   ```

2. 개발 서버 실행:
   ```bash
   npm run dev
   ```

3. 브라우저에서 `http://localhost:5173` 접속

## 📦 배포 방법 (Vercel)

1. GitHub 저장소에 코드를 푸시합니다.
2. [Vercel](https://vercel.com)에 로그인 후 "Add New Project"를 선택합니다.
3. 해당 저장소를 연결하고 Build Command를 `npm run build`, Output Directory를 `dist`로 설정하여 배포합니다.

## ✅ 과제 요구사항 충족 내용

- [x] **React + TypeScript + Vite** 기반 프로젝트 구성
- [x] **localStorage** 기반 데이터 유지 (새로고침 시 유지)
- [x] **CRUD 구현**: 습관 생성, 조회(필터링 포함), 수정, 삭제 기능 완비
- [x] **리스트/상세/수정 흐름**: 모달 기반의 직관적인 사용자 흐름 구현
- [x] **입력값 검증**: 습관명 미입력 시 저장 방지 로직 포함
- [x] **반응형 디자인**: 모바일 및 PC 환경 최적화
- [x] **한국어 UI**: 모든 텍스트 및 카테고리 한국어 적용
- [x] **초기 데이터**: 전공 공부, 물 마시기, 걷기 등 샘플 데이터 3종 포함
- [x] **빈 상태 화면**: 데이터 없을 시 안내 메시지 표시
