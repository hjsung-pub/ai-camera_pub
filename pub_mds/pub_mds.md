# 퍼블리싱 작업 가이드

## 1. 프로젝트 개요

이 프로젝트는 AI 카메라 기능을 제공하는 React 기반 웹 애플리케이션입니다. Android WebView 안에서 실행되는 상황을 고려해 `HashRouter`를 사용하고, Android 네이티브 앱과 메시지를 주고받는 브릿지 코드가 포함되어 있습니다.

현재 구현 기준 주요 기능은 다음과 같습니다.

- AI 카메라 촬영 요청
- Android 네이티브에서 전달하는 AI 분석 결과 수신 및 화면 표시
- 카메라 권한 상태 표시
- 폐쇄망 API 주소 표시
- 사용자 로그인 상태 예시 및 로컬 스토리지 저장
- React Query 기반 API 호출 예시
- 소개/문의 예시 페이지

## 2. 기술 스택

| 구분 | 내용 |
| --- | --- |
| 프레임워크 | React 18 |
| 언어 | TypeScript |
| 빌드 도구 | Vite |
| 라우터 | React Router DOM v6, `HashRouter` |
| API 통신 | Axios |
| 서버 상태 | TanStack React Query |
| 전역 상태 | React Context |
| 스타일 | 전역 SCSS 클래스 방식 (CSS Module 미사용) |

이 프로젝트는 CSS Module을 사용하지 않고, `src/assets/styles/global.scss`를 통해 전역 SCSS를 import하는 구조입니다.

## 3. 실행 및 빌드

```bash
npm install
npm run dev
npm run build
npm run preview
```

개발 서버 기본 주소는 Vite 기본값인 `http://localhost:5173`입니다.

환경변수 예시는 `.env.example`에 있습니다. 로컬에서 API 주소를 변경해야 하면 루트에 `.env.local`을 만들고 아래 값을 조정합니다.

```bash
VITE_API_BASE_URL=http://localhost:3000/api
VITE_ENV=development
```

## 4. 프로젝트 구조

```text
src/
├── api/
│   ├── common/
│   │   ├── apiQuery.ts
│   │   ├── apiRequest.ts
│   │   └── httpClient.ts
│   ├── endpoints/
│   │   └── user.ts
│   └── types/
│       ├── common.ts
│       └── user.ts
├── assets/
│   ├── fonts/
│   ├── images/
│   └── styles/
│       ├── abstracts/
│       │   ├── _mixins.scss
│       │   └── _variables.scss
│       │   └── index.scss
│       ├── base/
│       │   ├── _elements.scss
│       │   ├── _reset.scss
│       │   └── _utilities.scss
│       ├── components/
│       │   ├── _alert.scss
│       │   ├── _button.scss
│       │   ├── _card.scss
│       │   ├── _form.scss
│       │   ├── _list.scss
│       │   └── _spinner.scss
│       ├── layout/
│       │   ├── _container.scss
│       │   └── _navigation.scss
│       ├── pages/
│       │   ├── _about.scss
│       │   ├── _contact.scss
│       │   └── _home.scss
│       └── global.scss
├── bridge/
│   └── androidBridge.ts
├── pages/
│   ├── AboutPage.tsx
│   ├── ContactPage.tsx
│   ├── HomePage.tsx
│   └── HomePageClosedNet.tsx
├── routes/
│   └── AppRouter.tsx
├── store/
│   └── AppStateContext.tsx
├── utils/
└── main.tsx
```

퍼블리싱 작업 시 주로 확인할 파일은 다음과 같습니다.

- `src/pages/HomePage.tsx`: 메인 AI 카메라 화면
- `src/pages/AboutPage.tsx`: 소개/로그인 예시 화면
- `src/pages/ContactPage.tsx`: 문의 입력 예시 화면
- `src/routes/AppRouter.tsx`: 상단 내비게이션 및 라우팅
- `src/assets/styles/abstracts/`: 변수, 믹스인 등 설계 레이어
- `src/assets/styles/base/`: 리셋, 기본 태그, 유틸리티 클래스
- `src/assets/styles/components/`: 공통 UI 컴포넌트 클래스
- `src/assets/styles/layout/`: 레이아웃 관련 클래스
- `src/assets/styles/pages/`: 페이지 단위 전용 스타일
- `src/assets/images/`: 이미지 에셋 위치
- `src/assets/fonts/`: 폰트 에셋 위치

## 5. 라우팅 구조

현재 실제 라우팅은 3개입니다.

| 경로 | 컴포넌트 | 역할 |
| --- | --- | --- |
| `/` | `HomePage` | AI 카메라 촬영/분석 결과 화면 |
| `/about` | `AboutPage` | 앱 소개 및 사용자 정보 예시 |
| `/contact` | `ContactPage` | 문의 메시지 입력 예시 |

라우터는 `HashRouter`이므로 실제 URL은 `/#/`, `/#/about`, `/#/contact` 형태입니다. Android WebView 환경 배포를 고려하면 이 구조를 유지하는 것이 안전합니다.

`HomePageClosedNet.tsx`는 폐쇄망 최적화용 홈 화면으로 보이지만 현재 라우터에 연결되어 있지 않습니다. 실제 폐쇄망 전용 화면으로 사용할지 여부는 기획/개발 확인이 필요합니다.

## 6. 화면별 퍼블리싱 요건

### 6.1 홈 화면

파일: `src/pages/HomePage.tsx`

구성 요소:

- 페이지 카드
- 타이틀: `AI 카메라 분석`
- 폐쇄망 환경 안내 박스
- 로그인 상태 안내 영역
- 카메라 상태 영역
- 카메라 촬영 버튼
- 마지막 분석 시간
- AI 분석 탭 형태의 버튼
- AI 분석 결과 목록
- 사용자 목록 API 예시 영역

퍼블리싱 시 유의사항:

- 카메라 촬영 버튼은 `cameraGranted`가 false이면 비활성화됩니다.
- AI 분석 결과는 Android 네이티브에서 `PHOTO_ANALYZED` 이벤트를 넘겨야 표시됩니다.
- 분석 이미지 영역은 현재 인라인 스타일로 `maxWidth: 200px`, `maxHeight: 150px`가 지정되어 있습니다. 디자인 적용 시 클래스화하는 것이 좋습니다.
- 폐쇄망 안내 박스와 탭 버튼에도 인라인 스타일이 있습니다. 실제 퍼블리싱 단계에서는 CSS 클래스로 분리하는 것을 권장합니다.
- 사용자 목록 영역은 API 예시 성격이 강합니다. 최종 서비스 화면에 노출할지 확인이 필요합니다.

### 6.2 소개 화면

파일: `src/pages/AboutPage.tsx`

구성 요소:

- 페이지 카드
- 앱 설명 문구
- 입력 테스트 필드
- 입력값 표시
- 사용자 정보 예시 카드
- 로그인 예시/로그아웃 버튼

퍼블리싱 시 유의사항:

- 현재 로그인은 실제 API가 아닌 mock 사용자 데이터를 저장하는 예시입니다.
- 입력값은 `AppStateContext`의 페이지 상태에 저장됩니다.
- 실제 서비스 화면이 아니라 샘플 화면에 가까우므로 최종 디자인 범위 확인이 필요합니다.

### 6.3 연락처 화면

파일: `src/pages/ContactPage.tsx`

구성 요소:

- 페이지 카드
- 메시지 입력 textarea
- 전송 버튼
- 입력된 메시지 표시

퍼블리싱 시 유의사항:

- 전송 버튼은 현재 `alert`만 실행합니다.
- 실제 제출 API, 성공/실패 상태, validation 문구가 필요한지 확인이 필요합니다.

## 7. 스타일 구조

스타일 진입점은 `src/assets/styles/global.scss`입니다.

- 스타일은 SCSS 구조로 관리하며 CSS Module은 사용하지 않습니다.
- 폴더는 `abstracts`, `base`, `components`, `layout`, `pages`로 분리되어 있습니다.
- 공통 토큰/기본 스타일/컴포넌트/레이아웃/페이지 스타일을 역할별로 나눠 유지보수합니다.
- 모든 스타일 로딩은 `src/assets/styles/globla.scss`에서 일괄 관리합니다.

## 8. 에셋 관리

이미지 파일은 `src/assets/images/`에 배치합니다.

```tsx
import logo from '../assets/images/logo.png';

<img src={logo} alt="Logo" />
```

폰트 파일은 `src/assets/fonts/`에 배치하고 CSS에서 `@font-face`로 등록합니다.

```css
@font-face {
  font-family: 'CustomFont';
  src: url('../fonts/custom-font.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
```

폐쇄망 환경을 고려하면 외부 CDN, 외부 웹폰트, 원격 이미지 의존성은 피하고 프로젝트 내부 에셋으로 포함하는 것이 좋습니다.

## 9. Android WebView 연동 포인트

파일: `src/bridge/androidBridge.ts`

웹에서 Android로 보내는 메시지:

```ts
sendToAndroid('OPEN_CAMERA', {
  source: 'HomePage',
  requestedAt: new Date().toISOString(),
});
```

Android에서 웹으로 전달해야 하는 분석 완료 이벤트:

```json
{
  "event": "PHOTO_ANALYZED",
  "payload": {
    "imageUrl": "이미지 경로 또는 base64",
    "analysis": {
      "objects": ["object1", "object2"],
      "confidence": 0.95,
      "description": "분석 설명"
    }
  }
}
```

퍼블리싱 시 유의사항:

- WebView 내부에서는 해시 라우팅 기준으로 화면이 이동합니다.
- 네이티브 브릿지가 없는 일반 브라우저에서는 Android 메시지가 콘솔 로그로 대체됩니다.
- 카메라 권한 상태에 따라 버튼 disabled 상태가 바뀌므로 disabled 디자인이 필요합니다.

## 10. API 및 폐쇄망 요건

API 기본 주소는 `VITE_API_BASE_URL`을 우선 사용하고, 없으면 `http://localhost:3000/api`를 사용합니다.

관련 파일:

- `src/api/common/httpClient.ts`
- `src/api/common/apiRequest.ts`
- `src/api/common/apiQuery.ts`
- `src/api/endpoints/user.ts`

폐쇄망 배포 관점의 유의사항:

- 외부 CDN 사용 금지
- 웹폰트/이미지/아이콘은 로컬 에셋으로 포함
- API 주소는 `.env.local` 또는 배포 환경변수로 주입
- 빌드 결과물은 `dist/` 폴더 기준으로 배포
- Android WebView에서 파일 경로, 이미지 URL, base64 이미지 표시 방식 확인 필요

## 11. 현재 퍼블리싱 리스크 및 정리 필요 항목

- `README.md`의 스타일 설명은 실제 코드와 다를 수 있습니다. 실제 구현은 전역 SCSS 방식입니다.
- `HomePageClosedNet.tsx`는 존재하지만 라우팅되지 않습니다.
- `alert-info`, `text-red-500`, `btn-sm` 클래스는 현재 SCSS 구조에 반영 완료되었으며, 향후 네이밍 컨벤션 통일 여부만 검토하면 됩니다.
- 홈 화면 일부 UI가 인라인 스타일로 작성되어 있어 유지보수성이 낮습니다.
- `HomePage.tsx` 안의 사용자 목록 API 영역은 예시 기능으로 보이며 최종 노출 여부 확인이 필요합니다.
- `AboutPage`, `ContactPage`는 샘플 화면 성격이 강합니다. 실제 서비스에 필요한 화면인지 확인이 필요합니다.
- 현재 반응형 미디어쿼리가 없습니다. 모바일 WebView 기준 해상도 대응이 필요합니다.
- 접근성 측면에서 버튼 아이콘 텍스트, 이미지 alt, 폼 label 연결 상태를 추가 점검해야 합니다.

## 12. 퍼블리싱 작업 권장 순서

1. 최종 화면 범위 확인
2. 홈 화면 중심으로 디자인 적용
3. 인라인 스타일을 CSS 클래스로 분리
4. 누락된 공통 클래스 추가
5. 모바일 WebView 기준 반응형 스타일 추가
6. 이미지/폰트/아이콘 에셋 로컬화
7. disabled, loading, empty, error 상태 디자인 정리
8. Android 브릿지 이벤트 수신 후 분석 결과 UI 확인
9. 폐쇄망 API 주소 표시 및 배포 환경 확인
10. `npm run build`로 타입/빌드 검증

## 13. 퍼블리싱 체크리스트

### 레이아웃

- [ ] 360px, 375px, 390px, 412px, 768px 이상 화면 확인
- [ ] Android WebView 상단/하단 safe area 또는 시스템 UI 간섭 확인
- [ ] 카드 내부 여백과 섹션 간격 통일
- [ ] 분석 결과 이미지 비율 깨짐 여부 확인
- [ ] 긴 텍스트, 긴 객체명, 긴 API 주소 줄바꿈 처리

### 컴포넌트

- [ ] 버튼 기본/hover/disabled/loading 상태 정의
- [ ] alert info/warning/error/success 상태 정의
- [ ] input/textarea focus 상태 정의
- [ ] empty 상태 문구 스타일 정의
- [ ] 분석 결과 리스트 카드 스타일 정의

### 에셋

- [ ] 외부 CDN 의존성 제거
- [ ] 웹폰트 로컬 포함 여부 확인
- [ ] 이미지 최적화 및 경로 확인
- [ ] Android WebView에서 이미지 표시 방식 확인

### 기능 상태

- [ ] 카메라 권한 허용/거부/확인 중 상태 확인
- [ ] Android 브릿지 미연결 브라우저 상태 확인
- [ ] 분석 결과 0개/1개/여러 개 상태 확인
- [ ] API 로딩/에러/성공 상태 확인
- [ ] 로그인 전/후 상태 확인

## 14. 확인이 필요한 기획 질문

- 실제 최종 화면은 홈 화면만인지, 소개/연락처 화면도 포함되는지
- `HomePageClosedNet.tsx`를 실제 폐쇄망 화면으로 라우팅할지
- 사용자 목록 API 예시 영역을 최종 화면에서 제거할지
- Android에서 전달하는 `imageUrl` 형식이 URL인지 base64인지
- AI 분석 결과에 객체명/신뢰도/설명 외 추가 항목이 있는지
- 디자인 기준 해상도와 최소 지원 Android WebView 버전
- SK하이닉스 브랜드 컬러, 폰트, 로고 사용 규정
