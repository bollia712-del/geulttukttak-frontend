# 글뚝딱 프론트엔드 V3
Node.js 20 이상 권장. Windows PowerShell: `npm.cmd install` 후 `npm.cmd run dev`. http://localhost:5173 접속. 기본 실행은 실제 백엔드 API 모드입니다. 백엔드 서버가 아직 없으면 `npm.cmd run dev:mock`으로 자체 목업 테스트가 가능합니다 (기존 서버는 Ctrl+C로 종료).

API 기본 주소: http://localhost:8000/api/v1. CORS 허용 origin: http://localhost:5173. GET /options의 success/data 및 recipients/purposes/tones의 code/label, content_max_length를 반영합니다. 선택지 조회 실패 시 기본 선택지와 재조회 안내 표시. POST /generate는 recipient, purpose, tone, content를 전송합니다. 성공 응답의 제목, 인사, 본문, 끝인사, 복사용 전체 본문, placeholders, masking, profanity 처리. 각 감지 경고는 해당 플래그가 true일 때 독립적으로 표시합니다. 400 오류 안내, 500/502/504 및 응답 없는 네트워크 오류 재시도. 35초 클라이언트 타임아웃. 실제 백엔드는 별도 실행해야 하며 API 키는 프론트엔드에 넣지 않습니다.

`npm.cmd run build`로 타입 검사 및 빌드. 실제 서버 연결 및 브라우저 회귀 테스트는 백엔드 코드 수령 후 진행하세요. `.env.example`은 설정 예시입니다.

## 백엔드 API 연동 및 실행 방법

### 1. 환경변수 설정

프로젝트 최상위 폴더(package.json이 있는 위치)에 .env 파일을 생성합니다.

Windows PowerShell에서 아래 명령어로 생성할 수 있습니다.

```powershell
Copy-Item .env.example .env
```

.env 파일의 내용은 다음과 같이 설정합니다.

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_MOCK=false
```

※ VITE_MOCK=false로 설정해야 실제 백엔드 서버로 요청이 전달됩니다.

### 2. 백엔드 서버 실행

백엔드 저장소:
https://github.com/day0-6/geulttukttak-backend

백엔드 README의 실행 방법에 따라 서버를 실행합니다.

### 3. 프론트엔드 실행

```powershell
npm.cmd install
npm.cmd run dev
```

### 4. 접속 주소

- 프론트엔드: http://localhost:5173
- 백엔드: http://localhost:8000
- Swagger API 문서: http://localhost:8000/docs

.env 설정을 변경한 경우 프론트엔드 서버를 재시작해야 합니다.
