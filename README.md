# 아침 러닝 + 저녁 웨이트 (개인용 웹 앱)

김용완 님의 2027 동아마라톤 준비 러닝 일지 + 3분할 웨이트(3분 휴식 타이머) 통합 앱입니다.
기록은 브라우저(localStorage)에만 저장되며 서버로 보내지 않습니다.

- 앱 열기: https://yongwan8-ux.github.io/workout-app/
- 현재 버전: **v115** (2026-12-30) — 👟 가민 신발(Gear)·젖산역치(LTHR) 200 응답 방어 강화(빈 본문·null·형식 불일치 무시, 기존 신발·존 보존) · `garmin-proxy` 워커는 메서드+정확한 하위 경로만 허용(사용자가 Cloudflare에서 재배포 필요). v114 에어코리아 실측 미세먼지·기상청 초단기 실황·자외선 연동 포함.
- 폰 홈 화면 추가: 삼성 인터넷/Chrome에서 위 주소를 연 뒤 메뉴 → `홈 화면에 추가` (아이콘·앱 이름·전체 화면으로 열림)
- 날씨는 Open-Meteo(무료·키 불필요)에서 직접 받고, data.go.kr 인증키를 넣으면 에어코리아·기상청 실측으로 바뀝니다.

## 업데이트 방법 (Pickle 작업용)

```
python3 github-pages/build.py        # workout-app-src/ → 단일 HTML·미니앱 페이지·배포본
cd github-pages/workout-app
git add -A && git commit -m "..." && git push origin main
```

소스는 `workout-app-src/`(HTML 골격 + `styles/`·`js/` 모듈)에 있습니다. `build.py`가 그 모듈을 이어 붙여
`downloads/workout-3split-timer.html`(검수용 단일 파일) · `workout-app/index.html`(피클 미니앱 페이지) ·
`github-pages/workout-app/index.html`(배포본)을 만듭니다. 배포본에는 manifest·아이콘·서비스워커 등록만 덧붙습니다.
모듈 구조와 편집 규칙은 `workout-app-src/README.md` 참고.
앱 내용을 크게 바꿨을 때는 `sw.js`의 `CACHE = 'workout-app-vNN'` 숫자를 올리면 예전 캐시가 정리됩니다.
