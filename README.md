# 🛡️ WWII Military Archive (2차 세계대전 인터랙티브 아카이브)

> **1939~1945 유럽 및 태평양 전선의 역사적 결전과 육·해·공 36종 결전병기 정밀 고증 인터랙티브 웹 아카이브**

[![Deploy to GitHub Pages](https://github.com/taehyeonglim/military-otaku/actions/workflows/deploy.yml/badge.svg)](https://github.com/taehyeonglim/military-otaku/actions/workflows/deploy.yml)
[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-amber?style=flat&logo=github)](https://taehyeonglim.github.io/military-otaku/)
[![React 19](https://img.shields.io/badge/React-19.0-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![Google Gemini API](https://img.shields.io/badge/AI-Gemini_2.5_Flash-8e75ff?logo=googlegemini)](https://ai.google.dev/)

🌐 **라이브 서비스 웹사이트**: **[https://taehyeonglim.github.io/military-otaku/](https://taehyeonglim.github.io/military-otaku/)**

---

## 📖 1. 프로젝트 개요

**WWII Military Archive**는 2차 세계대전의 주요 전황과 군사 기술 발전사, 육·해·공 대표 결전병기 36종의 제원 및 전략적 의의를 체계적으로 탐색할 수 있는 **반응형 밀리터리 아카이브 웹 애플리케이션**입니다.

역사적 사실(Historical Facts)과 전술 데이터에 기반한 정밀 고증을 제공하며, **Google Gemini GenAI 전술 시뮬레이션**, **인터랙티브 전황 타임랩스 지도**, **기술 계통도(Tech Tree)**, **밀덕 퀴즈 & 계급 인증 시스템**, **3대 전술 HUD 테마**를 탑재하여 높은 몰입감을 선사합니다.

---

## ✨ 2. 핵심 기능 안내

### 1) 🤖 AI 전술 전략관 & 역사적 What-If 시뮬레이터
- **5대 사전 고증 시뮬레이션 & 무기 1:1 결투 (즉시 분석)**
  - `노르망디 상륙작전`: 롬멜의 기갑사단 해안 즉각 반격 시나리오
  - `미드웨이 해전`: 나구모 기동부대의 2단계 정찰기 발진 강화 시나리오
  - `스탈린그라드 전투`: 파울루스 제6군의 조기 포위망 탈출 시나리오
  - `티거 I vs T-34-85 3대`: 1,000m 평원 기갑 교전 시뮬레이션
  - `스피트파이어 Mk IX vs 제로센 52형`: 고고도 붐앤줌 vs 저고도 선회전 공중전 분석
- **Google Gemini 2.5 Flash 실시간 맞춤 분석**
  - 사용자가 직접 가상 전술 질문을 입력하거나 추천 템플릿을 선택하여 단기 전황 변화, 승률 예측, 결정적 고증 요인 리포트 생성.
  - API Key는 사용자 브라우저의 `localStorage`에만 안전하게 보관됩니다.

---

### 2) 🗺️ 작전상황실 2.0 (Tactical Map & Timeline Scrubber)
- **유럽 전선 & 태평양 전선 정밀 벡터 전술 지도**
- **1939 ~ 1945년 전황 타임랩스 컨트롤러**:
  - 연도 슬라이더 및 자동 재생(Play/Pause) 기능으로 추축국 점령 판도와 연합군 반격선의 변화를 시각적으로 추적.
- **전술 핀 ↔ 병기 연동**:
  - 지도 상의 전투 마커 클릭 시 참전국, 사상자 통계, 투입된 핵심 결전병기 목록과 상세 제원으로 즉각 연결.

---

### 3) 🌳 5대 열강 무기 기술 계통도(Tech Tree) & 군사 교리(Doctrines)
- **3단계 기술 진화 계통도**:
  - `1단계: 개전 초기 (1939~1941)` → `2단계: 기술 도약 & 중장갑화 (1942~1943)` → `3단계: 결전병기 & 제트/원자력 (1944~1945)`
  - 국가별(독일, 소련, 미국, 영국, 일본) 및 병과별(육·해·공) 필터링 지원.
- **5대 열강 핵심 군사 교리 해설**:
  - 🇩🇪 독일: **전격전(Blitzkrieg)** & 임무형 지휘체계(Auftragstaktik)
  - 🇷🇺 소련: **종심 전투 교리(Deep Battle Theory)** & 포병 화력 집중
  - 🇺🇸 미국: **민주주의의 병기창(Arsenal of Democracy)** & 대량생산 정밀 보급
  - 🇬🇧 영국: **다우딩 시스템(방공 레이더망)** & 호송선단 대잠 방어
  - 🇯🇵 일본: **함대결전 교리(점감요격작전)**의 구조적 한계와 교훈

---

### 4) ⚔️ 결전병기 1:1 비교 분석기 & 5축 레이더 차트
- 최대 3종의 무기를 나란히 배치하여 정밀 제원(주포 구경, 장갑 두께, 최고 속도, 작전 반경, 중량, 생산량) 비교.
- **5축 전투력 레이더 차트 (Radar Capability Matrix)**:
  - `화력 (Firepower)`, `기동성 (Mobility)`, `방호력 (Armor)`, `양산성 (Production)`, `전황 영향도 (Impact)`
  - SVG 네온 발광 필터(`radar-glow`)와 최고 스펙 하이라이트 배지 제공.
- **추천 매치업 원클릭 프리셋**:
  - 최후의 중전차 3파전 (티거 II vs IS-2 vs M26 퍼싱)
  - 태평양 함재 전투기 삼총사 (F6F 헬캣 vs F4U 콜세어 vs 제로센)
  - 덴마크 해협의 결전 (비스마르크 vs HMS 후드 vs 프린츠 오이겐) 등

---

### 5) 🎖️ 밀리터리 고증 퀴즈 & 밀덕 계급 인증 챌린지
- 3단계 난이도(`신병`, `사관`, `최고 사령관`) 총 13+ 전문 고증 퀴즈 수록.
- Web Audio 음향 피드백(승리 팡파레, 경보음)과 문항별 상세 고증 해설.
- 정답 수에 따라 **이등병(Private)부터 최고 원수(Field Marshal)**까지 디지털 계급장 수여.

---

### 6) 🎨 3대 전술 비주얼 테마 시스템 (Theme Switcher)
- 🏛️ **사령부 앰버 (Command Amber)**: 최고 사령부의 클래식한 골드 앰버 HUD
- 🌲 **전술 올리브 드랩 (Tactical Olive)**: 야전 기갑 부대의 올리브 그린 & 카키 탄 위장 배색
- 📟 **나이트비전 CRT (Night Vision)**: 소나실 및 레이더 모니터의 인광 그린 + 실시간 CRT 스캔라인 오버레이

---

### 7) ⚡ 스마트 유틸리티 & UX 편의기능
- **빠른 커맨드 팔레트 (⌘K / Ctrl+K)**: 키보드 입력만으로 병기 및 전투 즉시 검색.
- **전술 음향 엔진 (Web Audio API)**: 무소음 환경을 위한 원클릭 Mute 토글 지원.
- **즐겨찾기 & 원본 이미지 라이트박스**: 전 병기 고해상도 아카이브 뷰어.

---

## 🗂️ 3. 데이터셋 구성 및 무결성

| 구분 | 수량 | 세부 내용 |
| :--- | :---: | :--- |
| **결전병기 (Weapons)** | **36종** | 육상(전차/자주포) 12종, 해상(전함/항모/잠수함) 12종, 항공(전투기/폭격기/제트기) 12종 |
| **주요 결전 (Battles)** | **15개** | 폴란드 침공, 영국 본토 항공전, 바르바로사 작전, 진주만, 미드웨이, 스탈린그라드, 엘 알라메인, 과달카날, 쿠르스크, 노르망디, 레이테만, 벌지, 이오지마, 오키나와, 베를린 공방전 |
| **기술 노드 (Tech Nodes)** | **17개** | 1939~1945년 5대 열강의 세대별 군사 기술 혁신점 |
| **군사 교리 (Doctrines)** | **5대 교리** | 전격전, 종심전투, 민주주의 병기창, 다우딩 시스템, 함대결전 |
| **고증 퀴즈 (Quizzes)** | **13문항** | 신병/사관/사령관 3단계 계급 인증 문항 |

> **데이터 무결성 검증**: 모든 전투의 참전 병기와 무기별 참전 전투는 100% 양방향 대칭 링크(Bidirectional Symmetry)로 검증되어 있습니다.

---

## 🛠️ 4. 기술 스택 (Tech Stack)

- **Frontend Core**: React 19, TypeScript, Vite 6
- **Styling & Design**: Tailwind CSS v4, Lucide React Icons, Framer Motion
- **AI Integration**: `@google/genai` (Google Gemini 2.5 Flash SDK)
- **Audio Engine**: Web Audio API Synthesizer (`TacticalSoundEngine`)
- **Package Manager & Runtime**: Bun / Node.js
- **CI/CD & Hosting**: GitHub Actions, GitHub Pages

---

## 🚀 5. 로컬 개발 및 실행 방법

### 1) 저장소 클론 및 패키지 설치
```bash
# 저장소 클론
git clone https://github.com/taehyeonglim/military-otaku.git
cd military-otaku

# 패키지 설치 (Bun 권장)
bun install
# 또는 npm install
```

### 2) 개발 서버 실행
```bash
bun run dev
# 로컬 주소(기본 http://localhost:5173)로 접속
```

### 3) 데이터 무결성 검증 및 단위 테스트 실행
```bash
bun run test
# 26개 단위 테스트 및 데이터 무결성 전수 검사
```

### 4) 프로덕션 빌드
```bash
bun run build
# dist/ 디렉터리에 정적 웹 파일 번들링
```

---

## 📄 6. 라이선스

본 프로젝트는 오픈소스 프로젝트로, 교육 및 역사 연구 목적으로 자유롭게 탐색하고 학습할 수 있습니다.

코드는 [MIT License](LICENSE)로 공개합니다. 글·이미지·데이터는 포함되지 않으며, 권리는 각 저작자에게 있습니다.
