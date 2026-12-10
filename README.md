# 기린T의 사회연구소 아카이브

## Vercel 배포

1. 압축을 풀고 이 폴더의 파일을 Git 저장소에 올립니다.
2. Vercel에서 **Add New → Project**를 선택하고 저장소를 가져옵니다.
3. **Root Directory**는 `package.json`과 `vercel.json`이 있는 폴더로 지정합니다. 해당 파일들이 저장소 최상단에 있으면 기본값을 사용합니다.
4. **Deploy**를 누릅니다. Node.js 24와 Vite 빌드 설정은 프로젝트 파일에 들어 있습니다. 환경 변수는 필요하지 않습니다.

Git 저장소 연결 없이 CLI로 배포하려면 압축을 푼 폴더에서 `npx vercel --prod`를 실행합니다.

## 로컬 실행

Node.js 24가 설치된 환경에서 아래 명령을 실행합니다.

```sh
npx --yes pnpm@11.25.0 install --frozen-lockfile
npm run dev
```

`npm run build`로 배포용 파일을 만들면 `dist` 폴더에 저장됩니다.

## 자료 수정

`src/data/archiveData.js`의 `units`와 `schoolGroups`에서 제목, 설명, 태그, 학교명, 링크를 수정합니다. 각 항목에 고유한 `id`를 지정하고 `url`에 실제 자료 주소를 넣으면 새 창에서 열립니다. 빈 `url`은 예시 안내 페이지로 연결됩니다.
