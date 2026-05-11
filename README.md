# AI Camera

AI 기반 카메라 기능을 제공하는 React 웹 애플리케이션입니다. 사진 촬영 후 AI 분석 결과를 확인할 수 있습니다.

## 기술 스택

- **Frontend**: React 18, JavaScript
- **Build Tool**: Vite
- **Package Manager**: Yarn
- **Router**: React Router (HashRouter)
- **HTTP Client**: Axios
- **Data Fetching**: React Query (@tanstack/react-query)
- **Styling**: SCSS
- **State Management**: React Context

## 프로젝트 구조

```
src/
├── api/                    # API 관련 코드
│   ├── common/            # 공통 API 로직
│   │   ├── httpClient.js  # Axios 클라이언트 설정
│   │   ├── apiRequest.js  # 공통 API 요청 함수
│   │   └── apiQuery.js    # React Query 공통 훅
│   ├── endpoints/         # API 엔드포인트별 파일
│   │   └── user.js        # 사용자 관련 API
│   └── types/             # 타입 정의 (JSDoc 참고용)
│       ├── common.js
│       └── user.js
├── assets/                # 정적 자원
│   ├── images/           # 이미지 파일
│   ├── styles/           # SCSS 파일
│   └── fonts/            # 폰트 파일
├── bridge/
│   └── androidBridge.js  # Android WebView 브릿지
├── components/            # 공통 컴포넌트
│   ├── Accordion.jsx
│   ├── Tab.jsx
│   ├── form/
│   │   ├── Checkbox.jsx
│   │   ├── DatePicker.jsx
│   │   ├── Radio.jsx
│   │   ├── SelectBottomSheet.jsx
│   │   └── TextInput.jsx
│   └── popup/
│       ├── CommonBottomSheet.jsx
│       └── CommonPopup.jsx
├── layouts/               # 레이아웃 컴포넌트
│   ├── DefaultHeader.jsx
│   ├── DefaultLayout.jsx
│   └── OnlyPageLayout.jsx
├── pages/                 # 페이지 컴포넌트
│   ├── HomePage.jsx
│   ├── HomePageClosedNet.jsx
│   ├── AboutPage.jsx
│   ├── ContactPage.jsx
│   └── guide/            # 퍼블 가이드 페이지
├── routes/                # 라우팅 설정
│   ├── AppRouter.jsx
│   └── guideRoutes.jsx
├── store/                 # 전역 상태 관리
│   └── AppStateContext.jsx
├── utils/                 # 유틸리티 함수
│   ├── index.js
│   ├── date.js
│   ├── pagination.js
│   ├── number.js
│   ├── file.js
│   ├── image.js
│   ├── validation.js
│   └── device.js
└── main.jsx
```

## 설치 및 실행

### Prerequisites
- Node.js 20+
- Yarn

### 설치
```bash
yarn install
```

### 개발 서버 실행
```bash
yarn dev
```
서버가 `http://localhost:5173`에서 실행됩니다.

### 빌드
```bash
yarn build
```

### 미리보기
```bash
yarn preview
```

## 라우팅 구조

HashRouter를 사용하여 클라이언트 사이드 라우팅을 구현했습니다.

| 경로 | 페이지 | 설명 |
|------|--------|------|
| `/` | 홈 | 사진 촬영 및 AI 분석 결과 표시 |
| `/about` | 소개 | 앱 소개 + 사용자 정보 예시 |
| `/contact` | 연락처 | 문의 양식 |
| `/pub-guide` | 퍼블 가이드 | 컴포넌트 가이드 목록 |

## API 구조

### React Query 통합 (`api/common/apiQuery.js`)
```js
// 쿼리 훅 (데이터 조회용)
const { data, isLoading, error } = useApiQuery(
  ['users'],        // 캐시 키
  getUsersApi(),    // API 엔드포인트
  { enabled: true } // 옵션
);

// 뮤테이션 훅 (데이터 변경용)
const mutation = useApiMutation(
  updateUserApi(userId),
  {
    onSuccess: (data) => console.log('성공:', data),
    onError: (error) => console.log('실패:', error),
  }
);
```

## 유틸리티 함수

### 페이징 (`utils/pagination.js`)
```js
calculatePagination(options) // 페이징 정보 계산
generatePageNumbers(current, total) // 페이지 번호 배열 생성
```

### 숫자 포맷팅 (`utils/number.js`)
```js
formatNumberWithCommas(num) // 천 단위 콤마
formatFileSize(bytes) // 파일 크기 표시
formatCurrency(amount) // 통화 포맷팅
```

### 파일 처리 (`utils/file.js`)
```js
getFileExtension(filename) // 확장자 추출
isImageFile(filename) // 이미지 파일 확인
validateFileSize(file) // 파일 크기 검증
```

### 이미지 처리 (`utils/image.js`)
```js
resizeImage(file, width, height) // 이미지 크기 조정
convertImageFormat(file, format) // 포맷 변환
fileToBase64(file) // Base64 변환
```

### 유효성 검사 (`utils/validation.js`)
```js
isValidEmail(email) // 이메일 검증
validatePasswordStrength(password) // 비밀번호 강도
validateLength(text, min, max) // 길이 검증
```

### 디바이스 정보 (`utils/device.js`)
```js
checkCameraPermission() // 카메라 권한 확인
getBrowserInfo() // 브라우저 정보
getDeviceOrientation() // 디바이스 방향
```

## 폐쇄망 환경 설정

`.env.local` 파일을 생성하여 API 주소를 설정하세요:

```bash
VITE_API_BASE_URL=http://192.168.1.100:3000/api
VITE_ENV=production
```

## Android WebView 지원

HashRouter를 사용하여 Android WebView 환경에서의 안정성을 보장합니다.
`src/bridge/androidBridge.js`에서 네이티브 브릿지 통신을 처리합니다.

## 라이선스

This project is licensed under the MIT License.
