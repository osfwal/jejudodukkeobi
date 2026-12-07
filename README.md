# 제주도 비키니룸 두꺼비 (Dukkeobi) — 공식 홈페이지

제주시 신제주(신광로) 프리미엄 비키니룸 라운지 **두꺼비(Dukkeobi)** 의 원페이지 랜딩사이트.
블랙 베이스 다크 테마 + 에디토리얼 레이아웃.

> 이 프로젝트는 [제주도 퍼블릭 페이스](../제주도%20퍼블릭%20페이스), [제주도 에이원 퍼블릭](../제주도%20에이원%20퍼블릭)과
> 동일한 코드베이스/디자인 시스템을 재사용한 **별도의 실제 매장** 사이트입니다.
> 서로 다른 GitHub 계정·Vercel 프로젝트·도메인으로 독립 배포되어야 합니다 (아래 경고 참고).

## 기술 스택
Next.js (App Router) · React 19 · TypeScript · Tailwind CSS 3 · Framer Motion · Lenis · Lucide

## 실행 방법
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 프로덕션 빌드
npm run start    # 빌드 결과 실행
```

## 파일 구조
```
app/
  layout.tsx        # 메타데이터(SEO)·JSON-LD·폰트 preconnect·Navbar/Footer
  page.tsx          # 섹션 조립
  globals.css       # Tailwind + 유틸
  icon.png          # 파비콘 (야외 라운지 풀사이드 사진 크롭 — 간판 사진 받으면 교체 검토)
  manifest.ts       # PWA 매니페스트
  robots.ts / sitemap.ts
components/
  Navbar / Hero / Intro / Features / Process / SeoContent / FaqSection / Contact / Footer
  CopyAddress.tsx
  providers/SmoothScroll.tsx        # Lenis
  ui/ Button · Section · Reveal · Card · Faq   # 재사용 컴포넌트
lib/
  site.ts           # ★ 브랜드·연락처·이미지·FAQ 등 모든 콘텐츠
  utils.ts          # cn()
public/
  images/jejudo-bikini-room-dukkeobi-pool-lounge.jpg   # 보유 실사진 1장 (hero 포스터·인트로에 재사용)
  videos/hero-v2.mp4                       # hero 배경 영상 (H.264 재압축, 자동재생·음소거·반복)
  og-image.jpg                             # 공유 썸네일 1200×630, 위 사진에서 크롭
tailwind.config.ts  # 디자인 토큰
```

> Gallery 섹션은 없습니다 — 두꺼비가 보유한 실사진이 1장뿐이라, 입구/로비/리셉션/프라이빗 룸을
> 나열하는 갤러리 그리드를 억지로 채우지 않고 섹션 자체를 뺐습니다. 사진이 더 생기면
> `components/Gallery.tsx`를 (에이원 프로젝트 참고해) 다시 만들고 `app/page.tsx`·`navLinks`에 추가하세요.

## 브랜드 정보
- 상호: 제주도 비키니룸 두꺼비 (Dukkeobi)
- 주소: 제주특별자치도 제주시 신광로 75
- 전화: 010-9049-1953
- 영업: 연중무휴 24시간 / 예약 24시간
- 가격: 1인 ₩320,000 · 2인 ₩440,000 · 3인 ₩560,000 · 4인~ 문의 (페이스·에이원과 동일 기준가)

## ⚠️ 배포 전 반드시 처리할 것
1. **매장 사진** — 완료(현재 보유분 기준). 야외 라운지 풀사이드 사진 1장을 `jejudo-bikini-room-dukkeobi-pool-lounge.jpg`로
   받아 hero 배경 영상(`videos/hero-v2.*`)의 포스터·인트로·og-image에 재사용 중입니다. 입구/로비/리셉션/프라이빗 룸
   사진은 없어서 플레이스홀더를 만들지 않았고, Gallery 섹션 자체를 제거했습니다 — 실사진이 더 생기면 채우세요.
   (다른 매장인 페이스/에이원의 사진을 재사용하면 안 됩니다 — 사실과 다르고, 여러 도메인이 동일 이미지를 쓰면 구글이
   "같은 운영자의 스팸 네트워크"로 의심할 수 있는 신호가 됩니다.)
2. **파비콘** — 완료. 야외 라운지 풀사이드 사진 크롭(`app/icon.png`)으로 확정. 실제 간판 사진이 생기면
   간판 표기로 교체하는 것도 검토해 보세요.
3. **도메인** — `jejudodukkeobi.co.kr`로 구매 확정, 아직 구매 전. 코드(`app/layout.tsx`, `app/sitemap.ts`,
   `app/robots.ts`의 `siteUrl` 상수)에는 이미 이 값으로 반영되어 있습니다. 실제 구매 시 이 스펠링 그대로
   구매해야 하며, 만약 다른 스펠링으로 구매하게 되면 세 파일 전부 교체해야 합니다.
   (두 번째 도메인 `jejudobikiniroom.co.kr`을 함께 구매할 경우, 별도 사이트로 만들지 말고 이 도메인으로
   301 리다이렉트만 걸어두세요 — 중복 콘텐츠로 두 사이트 다 구글 페널티를 받을 위험이 있습니다.)
4. **지도 좌표** — `app/layout.tsx` JSON-LD의 `geo`는 OSM 지오코딩으로 얻은 **도로(신광로) 단위** 근사값입니다.
   번지(75)까지 정확한 값은 아니므로, 구글맵/네이버지도에서 건물 핀을 직접 찍어 더 정밀한 좌표로 교체하면 좋습니다.
5. **검색엔진 인증** — Vercel 프로젝트의 **Settings → Environment Variables**에 등록:
   ```
   NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=...
   NEXT_PUBLIC_NAVER_SITE_VERIFICATION=...
   ```

## 디자인 시스템 (다크)
- 컬러: `bg #0A0A0C` · `ink #F4F4F5` · `sub #9CA3AF` · `soft #131318` · `surface #16161C` · `accent #FF4E63`
- 폰트: Pretendard Variable, `letter-spacing -0.02em`, `line-height 1.7`
- radius: card 32px · image 28px · button 999px, max-width 1440px
- 애니메이션: Framer Motion fade-up(0.8s, stagger 0.12), Lenis smooth scroll

## SEO 현황
**메인 키워드**: 제주도 비키니룸 / 제주 비키니룸 / 제주도 두꺼비 / 제주 두꺼비 / 제주도 비키니룸 두꺼비 / 제주 비키니룸 두꺼비
**서브 키워드**: 제주도 유흥 / 제주 유흥
**구글 검색결과 노출 타이틀**: "제주도 비키니룸 두꺼비 공식홈페이지" 고정 (`app/layout.tsx` title.default)

6개 타겟 키워드 모두 title/description/H1/H3/FAQ/JSON-LD에 최소 1회 이상 "끊기지 않는 문자열"로 등장하도록
설계했습니다(브랜드명 어순상 자연히 포함되지 않는 키워드는 Hero 문단과 SeoContent 첫 문단에 별도로 자연스럽게 삽입).

페이스·에이원 프로젝트에서 검증된 온페이지 SEO·기술적 SEO·모바일 최적화·접근성 세팅을 동일하게 적용했습니다:
- title·description·keywords·OG·Twitter 카드, H1~H3 헤딩 위계, canonical 단일화
- JSON-LD `@graph`: NightClub+LocalBusiness(`makesOffer` 가격 구조화 데이터 포함) / WebSite / FAQPage
- `next/image` 반응형 최적화, 폰트 preconnect, 보안 헤더, 이미지 캐싱
- `viewport`/`100svh`/반응형 그리드/44px+ 탭 타겟
- 스킵 링크·focus-visible·`prefers-reduced-motion` 대응

## 경쟁 사이트 참고
`jeju-bikini.yeojido.io` — 이 사이트를 목표 키워드에서 이겨야 함. 실제 두꺼비 매장과 무관한 브로커/대행업체 사이트로
확인됨 (에이원 때 확인한 `jeju-aone.yeojido.io`와 전화번호 010-7776-1347 동일, 주소도 실제 주소와 다름). 이미지 40장+,
"제주도 비키니룸" 반복 50회+로 콘텐츠 볼륨은 크지만 메타데이터·구조화 데이터가 부실함 — 우리 쪽 강점 포인트.

## 구글 마이 비즈니스(Business Profile) 연결 시 주의사항
현재 웹사이트 기준값(모두 `lib/site.ts` 한 곳에서 관리):
- 상호: **제주도 비키니룸 두꺼비**
- 주소: **제주특별자치도 제주시 신광로 75**
- 전화: **010-9049-1953**
- 영업시간: **연중무휴 24시간**

GBP 등록 시 위 4가지를 정확히 일치시키세요. **상호명 필드에는 실제 간판 상호만 입력**하고(키워드 붙이면 정책 위반 위험),
정확한 지도 핀 좌표를 받으면 JSON-LD `geo` 값을 교체해 주세요. GBP 상호명이 확정되면 `app/layout.tsx`의
JSON-LD `LocalBusiness.name`도 그 값과 정확히 일치하도록 교체하세요 (페이스/에이원 때와 동일한 이유 — NAP 일치).

## 다음 단계 (검색 상위노출)
1. 추가 매장 사진 확보 시 → `public/images/` 채우고 Gallery 섹션 복원 → 파비콘 교체
2. 도메인 `jejudodukkeobi.co.kr` 구매 → GitHub 별도 계정에 push → Vercel 배포 → 도메인 연결
3. 구글 서치콘솔 + 네이버 서치어드바이저 등록 → 사이트맵 제출 → 색인 요청
4. 구글 마이 비즈니스 + 네이버 스마트플레이스 등록 (정확한 좌표 반영 포함)
5. 페이스·에이원과 마찬가지로 백링크·리뷰·네이버 블로그 노출이 콘텐츠량보다 중요

> 페이스·에이원 사이트와 완전히 독립된 실제 매장·계정·도메인으로 운영해야 합니다. 같은 운영자가 여러 "공식홈페이지"를
> 이름만 바꿔 찍어내는 방식(doorway pages)은 구글 스팸 정책 위반이며, 적발 시 모든 사이트가 페널티 위험이 있습니다.

> 만 19세 이상 대상 업소 사이트입니다. 호스팅·광고 매체별 성인/유흥 콘텐츠 정책을 확인하세요.
