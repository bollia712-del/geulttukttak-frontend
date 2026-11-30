
# 글뚝딱 (Geulttukttak) Frontend V3

AI 기반 맞춤형 메일 및 메시지 자동 작성 서비스입니다.
수신 대상, 작성 목적, 희망 어조와 핵심 용건을 입력하면 상황에 맞는 제목과 본문을 생성합니다.

## 1. 기술 스택

- React
- TypeScript
- Vite
- Tailwind CSS
- Axios

## 2. 주요 기능

- 수신 대상 및 작성 목적 선택
- 희망 어조 선택
- AI 맞춤형 제목 및 본문 생성
- 빠른 입력 예시 제공
- 최대 1000자 입력 및 실시간 글자 수 표시
- 제목 및 본문 복사
- 어조 변경 및 재생성
- 학번, 이름, 과목명 등 빈칸 강조 표시
- 개인정보 마스킹 안내
- 비속어 감지 안내
- 필수 입력값 검증
- 서버 오류 안내 및 재시도 기능

## 3. 실행 환경

- Node.js 20 이상 권장
- npm
- Windows PowerShell
- Visual Studio Code

## 4. 환경변수 설정 (필수)

프로젝트 최상위 폴더(package.json이 있는 위치)에서 아래 명령어를 실행하여 .env 파일을 생성합니다.

```powershell
Copy-Item .env.example .env
```

생성된 .env 파일의 내용을 다음과 같이 설정합니다.

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_MOCK=false
```

반드시 VITE_MOCK=false로 설정해야 실제 백엔드 서버로 API 요청이 전달됩니다.

.env 파일의 설정을 변경한 경우 프론트엔드 서버를 재시작해야 합니다.

## 5. 백엔드 서버 실행

백엔드 GitHub 저장소:

https://github.com/day0-6/geulttukttak-backend

백엔드 저장소의 README에 작성된 실행 방법에 따라 백엔드 서버를 먼저 실행합니다.

OpenAI API 키는 백엔드에서 관리하며, 프론트엔드에는 입력하지 않습니다.

## 6. 프론트엔드 실행

Windows PowerShell에서 아래 명령어를 순서대로 실행합니다.

### 패키지 설치

```powershell
npm.cmd install
```

### 개발 서버 실행

```powershell
npm.cmd run dev
```

### 접속 주소

- 프론트엔드: http://localhost:5173
- 백엔드: http://localhost:8000
- Swagger API 문서: http://localhost:8000/docs

프론트엔드와 백엔드 서버가 동시에 실행되어 있어야 정상적인 API 연동이 가능합니다.

## 7. 자체 목업 모드 실행

백엔드 서버 없이 프론트엔드 기능을 테스트하려면 다음 명령어를 실행합니다.

```powershell
npm.cmd run dev:mock
```

기존 서버가 실행 중이라면 Ctrl+C로 종료한 후 실행합니다.

자체 목업 모드는 실제 OpenAI API를 호출하지 않습니다.

## 8. API 연동 구조

API 기본 주소:

http://localhost:8000/api/v1

CORS 허용 주소:

http://localhost:5173

| Method | Endpoint | Description |
|---|---|---|
| GET | /options | 수신 대상, 작성 목적, 어조 및 최대 입력 길이 조회 |
| POST | /generate | AI 글 생성 및 어조 변경 |

GET /options의 응답에 포함된 code, label, content_max_length를 화면에 반영합니다.

POST /generate 요청에는 recipient, purpose, tone, content를 전달합니다.

성공 응답의 제목, 인사, 본문, 끝인사, 전체 본문, placeholders, masking, profanity 정보를 처리합니다.

## 9. 오류 및 예외 처리

| 오류 코드 | 처리 방식 |
|---|---|
| 400 | 필수 입력값 및 잘못된 입력 안내 |
| 500 | 내부 서버 오류 안내 및 재시도 |
| 502 | AI 서비스 연결 오류 안내 및 재시도 |
| 504 | 응답 시간 초과 안내 및 재시도 |
| Network Error | 서버 연결 실패 안내 및 재시도 |

클라이언트 요청 타임아웃은 35초로 설정되어 있습니다.

개인정보 및 비속어 감지 경고는 백엔드 응답의 각 플래그에 따라 독립적으로 표시됩니다.

## 10. 빌드 및 검사

```powershell
npm.cmd run build
```

TypeScript 타입 검사 및 Vite 프로덕션 빌드를 수행합니다.

빌드 결과는 dist 폴더에 생성됩니다.

## 11. 개발 및 테스트 현황

- 프론트엔드 UI 및 기능 구현 완료
- 백엔드 목업 API 연동 완료
- 제목 및 본문 생성 테스트 완료
- 어조 변경 및 재생성 테스트 완료
- 개인정보 마스킹 및 비속어 감지 테스트 완료
- 500, 502, 504 오류 처리 테스트 완료
- 네트워크 오류 및 재시도 테스트 완료
- TypeScript 타입 검사 및 최종 빌드 통과

실제 OpenAI API를 사용하는 최종 실행 시에는 백엔드 서버의 설정 및 동작 상태를 확인해야 합니다.

## 12. 프로젝트 저장소

Frontend:
https://github.com/bollia712-del/geulttukttak-frontend

Backend:
https://github.com/day0-6/geulttukttak-backend
