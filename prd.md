# 제품 요구사항 정의서 (PRD) - 스포츠 재활의 중요성 홈페이지

이 문서는 "스포츠 재활의 중요성"을 알리고 사용자에게 유용한 정보를 제공하는 프리미엄 웹사이트의 제품 요구사항 정의서(PRD)입니다.

---

## 1. 프로젝트 개요 (Overview)

### 1.1 프로젝트 배경
스포츠 활동 인구의 증가와 전문 체육 및 생활 체육의 활성화로 인해 스포츠 부상 또한 지속적으로 증가하고 있습니다. 많은 사람들이 부상 후 적절한 재활 치료의 중요성을 간과하거나 시기를 놓쳐 만성 통증이나 재부상으로 이어지는 경우가 많습니다. 이에 본 프로젝트는 **스포츠 재활의 정의, 필요성, 단계별 과정, 그리고 일상생활에서의 예방 운동** 정보를 효과적으로 전달하는 고품질 홈페이지를 구축하고자 합니다.

### 1.2 목표 (Goals)
* **정보 제공 및 인식 제고**: 사용자에게 스포츠 재활의 필수성을 시각적이고 직관적으로 전달합니다.
* **사용자 경험(UX) 극대화**: 부드러운 애니메이션, 모던한 타이포그래피, 신뢰감을 주는 색상 조합을 통해 전문적이고 고급스러운 느낌을 줍니다.
* **상호작용성 제공**: 자가 진단 도구 및 대화형 재활 스트레칭 가이드를 통해 단순 정보 전달을 넘어 사용자가 참여할 수 있는 웹 앱을 지향합니다.

---

## 2. 타겟 사용자 (Target Audience)
1. **일반 생활체육 동호인**: 러닝, 등산, 헬스, 구기 종목 등을 즐기며 부상 예방 및 초기 대처에 관심이 있는 일반인.
2. **스포츠 부상 경험자**: 현재 부상 후 재활 치료를 받고 있거나, 홈 트레이닝으로 재활을 하고자 하는 환자/사용자.
3. **학생 및 전문 선수**: 재활 과정과 체계적인 신체 관리법을 학습하고자 하는 관련 분야 종사자 및 선수.

---

## 3. 기술 스택 및 개발 원칙 (Tech Stack & Core Principles)

### 3.1 기술 스택
* **Core**: HTML5, Vanilla JavaScript (ES6+)
* **Styling**: Vanilla CSS (CSS Variables, Flexbox, Grid, CSS Transitions/Animations)
* **Fonts**: Google Fonts (Outfit, Inter, Noto Sans KR)
* **Icons**: Lucide Icons (CDN) 또는 SVG 직접 구현

### 3.2 핵심 개발 원칙
* **Premium & Dynamic Design**: 브라우저 기본 UI 스타일을 배제하고, 프리미엄 다크 모드/라이트 모드 테마, 글래스모피즘(Glassmorphism), 세련된 그라데이션, 마이크로 인터랙션(Hover, Scroll trigger animation)을 적용합니다.
* **No Placeholders**: 모든 콘텐츠(이미지, 일러스트, 더미 텍스트)는 완성도 높은 리얼 데이터와 직접 생성한 일러스트를 사용합니다.
* **반응형 웹 디자인 (Responsive Web)**: 데스크톱, 태블릿, 모바일 기기 모두에 최적화된 반응형 레이아웃을 제공합니다.
* **SEO 및 시맨틱 마크업**: 올바른 HTML5 시맨틱 태그 사용 및 메타 데이터 구축.

---

## 4. 페이지 구성 및 핵심 기능 (Page Structure & Key Features)

### 4.1 전체 사이트 맵 (Sitemap)
사이트는 싱글 페이지 애플리케이션(SPA) 스타일의 부드러운 스크롤 섹션 구성 또는 직관적인 탭/페이지 전환으로 설계합니다.

```mermaid
graph TD
    A[메인 홈] --> B[스포츠 재활이란?]
    A --> C[재활의 4가지 중요성]
    A --> D[단계별 재활 프로세스]
    A --> E[대화형 자가 진단]
    A --> F[부위별 예방 & 재활 스트레칭 가이드]
```

### 4.2 상세 요구사항

#### 섹션 1: 히어로 섹션 (Hero Section)
* **기능 및 디자인**: 
  * 역동적이면서도 신뢰감을 주는 그라데이션 배경 및 스포츠 일러스트/이미지 배치.
  * 사이트의 아이덴티티를 나타내는 강력한 헤드카피와 서브카피 ("완벽한 복귀를 위한 첫걸음, 스포츠 재활").
  * CTA(Call to Action) 버튼: "나의 상태 자가 진단하기" 또는 "재활 프로세스 알아보기".

#### 섹션 2: 스포츠 재활의 정의 및 필요성 (About Rehab)
* **기능 및 디자인**:
  * 단순 치료(Treatment)와 재활(Rehabilitation)의 차이점을 직관적으로 비교하는 슬라이더 또는 카드 컴포넌트.
  * 왜 스포츠 재활이 필요한지 설명하는 4가지 핵심 요인 소개 (통증 감소, 가동범위 회복, 근력 강화, 재발 방지).

#### 섹션 3: 4단계 재활 프로세스 (Rehab Process)
* **기능 및 디자인**:
  * **1단계: 통증 및 염증 조절** $\rightarrow$ **2단계: 관절 가동범위 및 유연성 회복** $\rightarrow$ **3단계: 근력 및 지구력 재건** $\rightarrow$ **4단계: 기능적 훈련 및 스포츠 복귀**.
  * 가로 스크롤 타임라인 또는 탭 카드 레이아웃을 사용하여 각 단계별 치료 목표와 예시 운동 제시.

#### 섹션 4: 부위별 자가 진단 툴 (Self-Diagnosis Tool)
* **기능 및 디자인**:
  * 사용자가 아픈 부위(목/어깨, 허리, 무릎, 발목 등)를 선택하고 3-4가지 질문에 답변하면 위험도 및 간단한 가이드라인을 제공하는 인터랙티브 모듈.
  * 결과 화면에서 맞춤형 스트레칭 추천 콘텐츠로 즉시 이동 가능하게 연결.

#### 섹션 5: 부위별 예방 스트레칭 가이드 (Exercise Library)
* **기능 및 디자인**:
  * 카드형 그리드로 구성된 운동 라이브러리.
  * 필터링 기능 (목/어깨, 허리, 하체).
  * 각 카드 클릭 시 상세한 동작 설명, 주의 사항, 권장 횟수 팝업(모달) 또는 아코디언 제공.
  * 시각적 집중을 돕는 심플한 루프 애니메이션 또는 고해상도 그래픽 활용.

---

## 5. UI/UX 디자인 시스템 (Design System)

### 5.1 Color Palette
* **Primary (Accent)**: `#10B981` (Emerald Green - 생동감과 치유를 상징) 또는 `#2563EB` (Royal Blue - 전문성과 신뢰)
* **Background**: `#0F172A` (Slate Dark - 어두운 세련됨) 또는 `#F8FAFC` (Slate Light - 깨끗하고 정돈된 밝음)
* **Card/Surface**: `#1E293B` (Dark Surface with translucent backdrop filter - 글래스모피즘 효과)
* **Text**: `#F8FAFC` (Primary Text), `#94A3B8` (Secondary Text)

### 5.2 Typography
* **Font Family**: `Outfit` (영문/숫자 헤드라인용), `Noto Sans KR` (국문 본문용)
* **Hierarchy**:
  * Display: 3.5rem / Bold (Hero copy)
  * Heading 1: 2.25rem / SemiBold (Section Title)
  * Heading 2: 1.5rem / Medium (Card Title)
  * Body: 1rem / Regular (Line-height 1.6)

### 5.3 Micro-interactions & Animations
* **Hover Effect**: 모든 버튼과 카드 컴포넌트는 Hover 시 약간의 Scale up (1.02배), Box-shadow 추가, 테두리 그라데이션 활성화.
* **Scroll Animation**: 사용자가 스크롤을 내릴 때 각 섹션이 Fade-in & Slide-up 방식으로 서서히 등장 (Intersection Observer API 사용).
* **Self-Diagnosis Step Transition**: 질문지 진행 시 부드러운 Slide-left/right 전환 애니메이션 적용.
