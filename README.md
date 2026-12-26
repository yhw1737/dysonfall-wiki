# 다이슨폴 위키

https://dysonfall.kr

- 글: 쪽마다 `.md` 파일 하나. 쓰는 법은 `template.md`
- 영어: `en/`에 같은 이름의 파일. 한국어 쪽을 고치면 영어 쪽도 고친다. 화면의 말은 `_data/words.yml`
- 목록과 차례: `_data/nav.yml`
- 패치: `_data/patches.yml`. 새 패치를 낼 때 `./patch.sh 1.1.0`. 그때까지의 쪽들이 `1.0.0/`에 그대로 남고, 위키 위쪽에서 고른다
- 모양: `assets/wiki.css`

`main`에 올리면 GitHub Pages가 1~2분 안에 새로 짓는다. 글꼴은 Galmuri (OFL, `assets/fonts/OFL.txt`).
