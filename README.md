# 아침 러닝 + 저녁 웨이트 (개인용 웹 앱)

김용완 님의 2027 동아마라톤 준비 러닝 일지 + 3분할 웨이트(3분 휴식 타이머) 통합 앱입니다.
기록은 브라우저(localStorage)에만 저장되며 서버로 보내지 않습니다.

- 앱 열기: https://yongwan8-ux.github.io/workout-app/
- 폰 홈 화면 추가: 삼성 인터넷/Chrome에서 위 주소를 연 뒤 메뉴 → `홈 화면에 추가` (아이콘·앱 이름·전체 화면으로 열림)
- 날씨는 Open-Meteo(무료·키 불필요)에서 직접 받아 옵니다.

## 업데이트 방법 (Pickle 작업용)

```
python3 github-pages/build.py        # downloads/workout-3split-timer.html → github-pages/workout-app/index.html
cd github-pages/workout-app
git add -A && git commit -m "..." && git push origin main
```

`build.py`는 원본 HTML에 manifest·아이콘·서비스워커 등록만 덧붙이고 원본 파일은 건드리지 않습니다.
앱 내용을 크게 바꿨을 때는 `sw.js`의 `CACHE = 'workout-app-v1'` 숫자를 올리면 예전 캐시가 정리됩니다.
