# Morning Club · 3인 Git 실습 (90분)
macOS 터미널 또는 Git Bash를 사용한다. Node.ts 22.12 이상(22 LTS 또는 24 LTS 권장)과 npm이 필요하다. 실제 결제는 없다.

## 0–10분 · 준비
진행자가 시작 PR을 main에 병합한 뒤 시작한다. 처음이면 아래 두 줄을 실행한다. 기존 사용자는 저장소 루트에서 시작한다.

```bash
git clone https://github.com/Mumin-fnbpeople/git-practice.git
cd git-practice
```

작업 중인 변경이 있다면 먼저 정리한다. 첫 번째 터미널에서 다음을 실행하고 표시된 로컬 주소를 연다. 서버는 켜 둔다. 이후 Git 명령은 같은 저장소의 두 번째 터미널에서 실행한다.

```bash
git status
git switch main
git pull --ff-only origin main
npm ci
npm run dev
```

## 10–35분 · 기능 하나씩 개발
각자 본인 줄만 터미널에서 실행한다. 터미널을 새로 열면 다시 입력한다.

- Hanna는 `me=hanna; file=src/menu.ts` — 바닐라라떼 4,500원 추가. 2잔을 담으면 상품 금액 9,000원.
- creed는 `me=creed; file=src/discount.ts` — 10,000원 이상이면 1,000원 할인. 아메리카노 1개와 소금빵 2개를 담으면 9,000원 결제.
- Mumin은 `me=mumin; file=src/points.ts` — 할인 후 금액의 5% 적립. 아메리카노 1잔이면 150P.

```bash
git status
git switch main
git pull --ff-only origin main
git switch -c "feature/$me"
```

변경사항이 있으면 덮어쓰지 말고 먼저 정리한다. 담당 파일 주석을 보고 코드를 수정한 뒤 화면에서 확인한다.

```bash
git diff
git add "$file"
git status
git diff --staged
git commit -m "수정"
git log -1 --oneline
```

아직 push하지 않는다. 아래 메시지를 본인 작업에 맞게 바꾸고 실행한다. 커밋 번호가 달라졌는지 확인한다.

```bash
git commit --amend -m "feat: 바닐라라떼 메뉴 추가"
git log -1 --oneline
git push -u origin HEAD
```

## 35–45분 · 리뷰와 통합 테스트
각자 GitHub에서 main 대상 PR을 연다. Hanna는 creed, creed는 Mumin, Mumin은 Hanna의 변경을 검토한다. 작성자는 테스트한 주문과 결과를 PR에 적는다. 수정 요청은 같은 브랜치에서 새 커밋을 만들고 push한다. 세 PR 모두 병합한 뒤 아래를 실행한다.

```bash
git switch main
git pull --ff-only origin main
git rev-parse --short HEAD
git switch -c "pick/$me"
```

세 화면에서 같은 커밋 번호를 확인한다. 메뉴를 하나씩 담으면 합계 11,000원, 할인 1,000원, 결제 10,000원, 적립 500P가 나와야 한다.

## 45–60분 · 작업 도중 영업시간 변경
모두 src/notice.ts의 같은 줄에서 ‘미정’을 본인 추천 메뉴로 바꾼다. Hanna는 바닐라라떼, creed는 소금빵, Mumin은 아메리카노다. **저장만 한다.** 갑자기 오전 9시 오픈 요청이 들어왔다.

```bash
git worktree add -b "check/$me" "../check-$me" origin/main
git worktree list
git diff
git -C "../check-$me" status
```

두 폴더의 공지를 비교한다. `cat src/notice.ts`와 `cat "../check-$me/src/notice.ts"`를 실행한다. 새 폴더에는 아직 ‘추천 미정’이 보인다.

**Mumin만** 새 폴더 ../check-mumin/src/notice.ts에서 10을 09로 바꾼다. 원래 터미널에서 실행한다.

```bash
git -C ../check-mumin diff
git -C ../check-mumin add src/notice.ts
git -C ../check-mumin commit -m "fix: 오픈 시간 오전 9시로 변경"
git -C ../check-mumin push -u origin HEAD
```

check/mumin → main PR을 먼저 병합한다. 이후 전원 원래 폴더에서 새 폴더가 깨끗한지 확인하고 제거한다. 원래 폴더의 추천이 남았는지 확인한다.

```bash
git -C "../check-$me" status
git worktree remove "../check-$me"
git diff
git add src/notice.ts
git commit -m "feat: $me 추천 메뉴 표시"
git push -u origin HEAD
```

각자 pick 브랜치에서 main 대상 PR을 연다.

## 60–85분 · 충돌 해결 릴레이
**Hanna → creed → Mumin** 순서다. 앞사람의 PR이 main에 병합된 후 자기 차례에만 다음을 실행한다.

```bash
git status -sb
git fetch origin
git merge origin/main
git status
```

CONFLICT가 나오면 src/notice.ts를 연다. HEAD 쪽은 내 추천, origin/main 쪽은 팀의 최신 버전이다. 충돌 표시와 중복 선언을 지우고 export const notice 한 줄만 남긴다. 09시 오픈과 앞사람의 추천을 유지하면서 내 추천을 추가한다. 마지막 사람의 결과는 아래와 같다.

```ts
export const notice = "영업 09–18시 | 추천 바닐라라떼, 소금빵, 아메리카노";
```

브라우저를 새로고침해 공지와 메뉴가 보이는지 확인한다. 처음부터 병합을 다시 하려면 병합 진행 중 커밋 전에 git merge --abort를 실행한다.

```bash
git add src/notice.ts
git diff --cached --check
git diff --cached
git status
git commit -m "merge: 영업시간과 추천 메뉴 통합"
git push
```

검사 오류가 있으면 커밋 전에 수정하고 다시 add한다. 리뷰어가 확인한 뒤 GitHub에서 PR을 병합하고 다음 사람에게 차례를 넘긴다.

## 85–90분 · 최종 확인
```bash
git switch main
git pull --ff-only origin main
git status -sb
git log --oneline --graph --decorate -10
npm run build
```

세 사람의 main 커밋 번호, 추천 3개, 09시 오픈, 세 메뉴 결제 10,000원과 500P 적립을 확인한다. 주문 후 장바구니가 비워지면 성공이다.
