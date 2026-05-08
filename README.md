# AI Camera 📸

AI 기반 카메라 기능을 제공하는 React 웹 애플리케이션입니다. 사진 촬영 후 AI 분석 결과를 확인할 수 있습니다.

## 🚀 기술 스택

- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite
- **Router**: React Router (HashRouter)
- **HTTP Client**: Axios
- **Data Fetching**: React Query (@tanstack/react-query)
- **Styling**: CSS Modules
- **State Management**: React Context

## 📁 프로젝트 구조

```
src/
├── api/                    # API 관련 코드
│   ├── common/            # 공통 API 로직
│   │   ├── httpClient.ts  # Axios 클라이언트 설정
│   │   ├── apiRequest.ts  # 공통 API 요청 함수
│   │   └── apiQuery.ts    # React Query 공통 훅
│   ├── endpoints/         # API 엔드포인트별 파일
│   │   └── user.ts        # 사용자 관련 API
│   └── types/             # API 타입 정의
│       ├── common.ts      # ApiResponse, ApiError, PageStateMap
│       └── user.ts        # User, LoginRequest, LoginResponse
├── assets/                # 정적 자원
│   ├── images/           # 이미지 파일
│   ├── styles/           # CSS 파일
│   │   ├── index.css
│   │   ├── global.css
│   │   └── components.css
│   └── fonts/            # 폰트 파일
├── pages/                 # 페이지 컴포넌트
│   ├── HomePage.tsx      # 메인 페이지 (카메라 촬영 + AI 분석)
│   ├── HomePageClosedNet.tsx # 폐쇄망용 메인 페이지
│   ├── AboutPage.tsx     # 소개 페이지 + 사용자 정보 예시
│   └── ContactPage.tsx   # 연락처 페이지
├── routes/                # 라우팅 설정
│   └── AppRouter.tsx
├── store/                 # 전역 상태 관리
│   └── AppStateContext.tsx # 사용자 정보 + 페이지 상태
├── utils/                 # 유틸리티 함수
│   ├── index.ts
│   ├── pagination.ts
│   ├── number.ts
│   ├── file.ts
│   ├── image.ts
│   ├── validation.ts
│   └── device.ts
├── App.tsx
├── main.tsx
└── vite-env.d.ts
```

## ✨ 주요 기능

### 📷 AI 카메라 기능
- 사진 촬영 및 파일 선택
- 이미지 크기 조정 및 압축
- AI 객체 감지 및 분석 결과 표시
- 분석 결과 저장 및 조회

### � React Query API 통합
- 자동 캐싱 및 백그라운드 업데이트
- 로딩/에러 상태 관리
- 쿼리 및 뮤테이션 공통 훅 제공
- 사용자 목록 조회 및 업데이트 예제

### �👤 사용자 관리
- 로그인/로그아웃 기능
- 사용자 정보 유지 (로컬 스토리지)
- 사용자별 환경 설정

### 🔧 유틸리티 기능
- 페이징 처리
- 파일 크기 및 확장자 검증
- 이미지 포맷 변환
- 디바이스 정보 확인
- 카메라 권한 체크

## 🛠️ 설치 및 실행

### Prerequisites
- Node.js 16+
- npm 또는 yarn

### 설치
```bash
npm install
```

### 개발 서버 실행
```bash
npm run dev
```
서버가 `http://localhost:5173`에서 실행됩니다.

### 빌드
```bash
npm run build
```

### 미리보기
```bash
npm run preview
```

## 🔗 라우팅 구조

HashRouter를 사용하여 클라이언트 사이드 라우팅을 구현했습니다.

| 경로 | 페이지 | 설명 |
|------|--------|------|
| `/` | 홈 | 사진 촬영 및 AI 분석 결과 표시 |
| `/about` | 소개 | 앱 소개 + 사용자 정보 예시 |
| `/contact` | 연락처 | 문의 양식 |

## 📡 API 구조

### React Query 통합 (`api/common/apiQuery.ts`)
```typescript
// 쿼리 훅 (데이터 조회용)
const { data, isLoading, error } = useApiQuery<User[]>(
  ['users'],        // 캐시 키
  getUsersApi(),    // API 엔드포인트
  { enabled: true } // 옵션
);

// 뮤테이션 훅 (데이터 변경용)
const mutation = useApiMutation<User, UpdateData>(
  updateUserApi(userId),
  {
    onSuccess: (data) => console.log('성공:', data),
    onError: (error) => console.log('실패:', error),
  }
);
```

### 공통 타입 (`api/types/common.ts`)
```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
}

interface ApiError {
  code: string;
  message: string;
}

type PageStateMap = Record<string, Record<string, unknown>>;
```

### 사용자 타입 (`api/types/user.ts`)
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin';
  preferences: {
    theme: 'light' | 'dark';
    language: string;
  };
}

interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  user: User;
  token: string;
}
```

### API 엔드포인트 (`api/endpoints/user.ts`)
```typescript
export const getUsersApi = () => ({
  method: 'GET' as const,
  url: '/users',
});

export const updateUserApi = (userId: string) => ({
  method: 'PUT' as const,
  url: `/users/${userId}`,
});
```

## 🛠️ 유틸리티 함수

### 페이징 (`utils/pagination.ts`)
```typescript
calculatePagination(options) // 페이징 정보 계산
generatePageNumbers(current, total) // 페이지 번호 배열 생성
```

### 숫자 포맷팅 (`utils/number.ts`)
```typescript
formatNumberWithCommas(num) // 천 단위 콤마
formatFileSize(bytes) // 파일 크기 표시
formatCurrency(amount) // 통화 포맷팅
```

### 파일 처리 (`utils/file.ts`)
```typescript
getFileExtension(filename) // 확장자 추출
isImageFile(filename) // 이미지 파일 확인
validateFileSize(file) // 파일 크기 검증
```

### 이미지 처리 (`utils/image.ts`)
```typescript
resizeImage(file, width, height) // 이미지 크기 조정
convertImageFormat(file, format) // 포맷 변환
fileToBase64(file) // Base64 변환
```

### 유효성 검사 (`utils/validation.ts`)
```typescript
isValidEmail(email) // 이메일 검증
validatePasswordStrength(password) // 비밀번호 강도
validateLength(text, min, max) // 길이 검증
```

### 디바이스 정보 (`utils/device.ts`)
```typescript
checkCameraPermission() // 카메라 권한 확인
getBrowserInfo() // 브라우저 정보
getDeviceOrientation() // 디바이스 방향
```

## 🎨 스타일링

CSS Modules를 사용하여 컴포넌트별 스타일을 관리합니다.

- `assets/styles/global.css`: 전역 스타일
- `assets/styles/components.css`: 컴포넌트 스타일
- `assets/styles/index.css`: 스타일 파일 import

## 📱 Android WebView 지원

HashRouter를 사용하여 Android WebView 환경에서의 안정성을 보장합니다.

## � 폐쇄망 환경 설정

이 애플리케이션은 폐쇄망 환경에서 사용할 수 있도록 설계되었습니다.

### 환경변수 설정

`.env.local` 파일을 생성하여 폐쇄망 환경을 설정하세요:

```bash
# API 설정
VITE_API_BASE_URL=http://192.168.1.100:3000/api


# 환경 구분
VITE_ENV=production
```

### 폐쇄망 환경 특징

- ✅ **외부 CDN 우회**: 모든 리소스를 로컬에서 로드
- ✅ **API 엔드포인트 설정**: 환경변수로 폐쇄망 내부 API 주소 지정
- ✅ **오프라인 지원**: 인터넷 연결 없이도 기본 기능 사용 가능

### 배포 시 주의사항

폐쇄망 환경에 배포할 때는 다음 파일들을 함께 배포하세요:

- `dist/` 폴더의 빌드 결과물

## 📝 최근 변경사항

### v1.1.0 (2024-05-XX)
- ✨ **React Query 통합**: `@tanstack/react-query` 추가로 효율적인 데이터 관리
- 🆕 **API 공통 모듈**: `useApiQuery`, `useApiMutation` 훅 제공
- 📡 **API 엔드포인트 구조화**: `api/endpoints/` 폴더에 엔드포인트별 파일 분리
- 🗑️ **OCR 기능 제거**: AI 분석 기능만 유지하여 간소화
- 📖 **API 호출 예제**: HomePage에 사용자 목록 조회/업데이트 예제 추가
- 🔧 **타입 안전성 강화**: API 응답 타입 정의 개선

### 변경된 파일들
- `src/api/common/apiQuery.ts` (신규)
- `src/api/endpoints/user.ts` (신규)
- `src/pages/HomePage.tsx` (업데이트)
- `src/pages/HomePageClosedNet.tsx` (OCR 제거)
- `src/main.tsx` (React Query Provider 추가)
- `package.json` (React Query 의존성 추가)

## 📄 라이선스

This project is licensed under the MIT License.
