import Link from "next/link";
import {
  buildBreadcrumb,
  buildFaqSchema,
  buildMetadata,
  buildServiceSchema,
  jsonLd,
} from "@/lib/seo";
import { KickoffCtaLink } from "@/components/marketing/KickoffCtaLink";
import { ReviewHighlights } from "@/components/content/ReviewHighlights";
import { PRODUCTS } from "@/lib/site";
import styles from "@/styles/keyword-landing.module.css";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";

const PAGE_PATH = "/vocal-training";

const PAGE_TITLE = "보컬트레이닝·보컬레슨 — 무엇을 배우고, 비용과 고르는 법";
const PAGE_DESCRIPTION =
  "보컬트레이닝과 보컬레슨에서 실제로 배우는 것, 진행 순서, 비용을 비교하는 기준과 선생님 고르는 법을 정리했어요. 유튜브 세타쓴 채널의 서영빈 원장이 성인 1:1로 직접 가르쳐요.";

export const metadata = buildMetadata({
  path: PAGE_PATH,
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  ogType: "article",
  image: "/images/coach/seo-youngbin-og-mic.jpg",
  keywords: [
    "보컬트레이닝",
    "보컬 트레이닝",
    "보컬레슨",
    "보컬 레슨",
    "보컬레슨 비용",
    "보컬레슨 가격",
    "성인 보컬레슨",
    "1:1 보컬레슨",
    "분당 보컬트레이닝",
  ],
});

const LEARN_CARDS = [
  {
    label: "BREATH",
    title: "호흡 — 숨을 붙잡아 두는 힘",
    desc: "숨을 많이 마시는 연습보다, 마신 숨이 한꺼번에 새지 않도록 붙잡아 두는 연습을 먼저 해요. 이게 잡히면 긴 소절에서 목으로 버티는 일이 줄어요.",
    href: "/guide/breathing/singing-diaphragm-breathing",
    linkLabel: "노래 복식호흡 연습",
  },
  {
    label: "VOICE",
    title: "발성 — 목 대신 몸이 일하게",
    desc: "고음에서 목이 조이는 건 대개 받쳐 줄 힘이 비어 있어서예요. 힘이 들어가야 할 곳을 찾으면 목 힘은 따라서 풀려요.",
    href: "/guide/throat-tension/why-throat-tightens",
    linkLabel: "노래할 때 목조임 원인",
  },
  {
    label: "PITCH",
    title: "음정과 리듬 — 귀와 목을 잇기",
    desc: "음정이 흔들리는 건 귀가 나빠서인 경우보다, 들은 음을 목이 따라가는 연결이 약해서인 경우가 많아요. 짧은 음부터 맞추는 순서로 다시 연결해요.",
    href: "/guide/pitch-rhythm/pitch-matching-practice",
    linkLabel: "음정 맞추는 연습 순서",
  },
  {
    label: "TONE",
    title: "음색 — 내 목소리의 결 찾기",
    desc: "좋아하는 가수 소리를 흉내 내기 전에, 힘을 뺐을 때 내 목소리가 어떤 결인지부터 들어 봐요. 음색은 그 위에서 다듬어요.",
    href: "/guide/vocal-technique/find-your-voice-tone",
    linkLabel: "내 목소리 톤 찾는 법",
  },
  {
    label: "EXPRESSION",
    title: "표현 — 가사가 들리는 노래",
    desc: "기교를 넣기 전에 가사를 어떤 마음으로 전할지 먼저 정리해요. 소리가 편해지면 표현에 쓸 여유가 그때 생겨요.",
    href: "/guide/hobby-singing/singing-expression",
    linkLabel: "노래 감정 표현",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "지금 소리부터 들어요",
    desc: "좋아하는 곡 한 소절과 간단한 발성을 들어 보고, 어디서 왜 막히는지 먼저 이야기해요. 같은 고음 문제라도 원인이 다르면 연습이 달라져요.",
  },
  {
    step: "02",
    title: "몸 쓰는 법을 바꿔요",
    desc: "잘 당기고, 깊은 발음으로 넣는 두 가지를 립트릴·텅트릴 같은 짧은 소리로 먼저 익혀요. 자세한 방법은 발성교정 안내에 정리해 두었어요.",
  },
  {
    step: "03",
    title: "매일 조금씩 반복해요",
    desc: "레슨에서 찾은 감각은 일주일 동안 그냥 두면 흐려져요. 하루 10~20분 루틴으로 몸이 그 감각을 기억하게 해요.",
  },
  {
    step: "04",
    title: "곡 안에서 확인해요",
    desc: "연습 소리에서만 되는 걸로 끝내지 않고, 실제 곡의 가사와 템포 안에서도 같은 소리가 나는지 녹음으로 확인해요.",
  },
];

const CHOOSE_CHECKS = [
  "첫 상담에서 내 소리를 직접 듣고, 왜 그렇게 나는지 원인을 말로 설명해 주는지 보세요.",
  "가르치는 사람의 소리와 설명을 미리 들어 볼 수 있는지 보세요. 영상이나 공연, 녹음이 있으면 수업 방향을 짐작하기 쉬워요.",
  "수업 시간 전체가 내 소리에 쓰이는 1:1인지, 몇 분 수업인지 확인하세요.",
  "수업과 수업 사이의 연습을 누가 어떻게 봐 주는지 물어보세요. 일주일에 한 번 수업만으로는 바뀐 감각이 남기 어려워요.",
  "녹음이 남는지, 해지와 환불 기준이 미리 적혀 있는지 확인하세요.",
];

const SOLO_GUIDES = [
  { href: "/guide/practice/how-to-sing-well", label: "노래 잘하는 법, 기초부터 순서대로" },
  { href: "/guide/practice/vocal-warmup-routine", label: "노래 전 목 푸는 법, 10분 워밍업" },
  { href: "/guide/practice/daily-vocal-practice-routine", label: "발성 연습 방법, 하루 20분 루틴" },
  { href: "/guide/practice/record-and-review-singing", label: "노래 녹음해서 듣는 법" },
  { href: "/guide/practice/self-taught-singing-limits", label: "노래 독학, 혼자 연습할 때 막히는 지점" },
];

const SIGNATURE = PRODUCTS.find((product) => product.id === "signature");
const DAILY = PRODUCTS.find((product) => product.id === "daily");
const DAILY_FEEDBACK = PRODUCTS.find((product) => product.id === "daily-feedback");

function formatPrice(value: number) {
  return `${value.toLocaleString("ko-KR")}원`;
}

const FAQ = [
  {
    q: "보컬트레이닝은 얼마나 받아야 달라지나요?",
    a: "첫 레슨에서 소리가 달라지는 걸 느끼는 분은 많아요. 다만 신경 쓰지 않아도 그 소리가 나오려면 몇 달은 반복이 필요해요. 얼마나 걸릴지는 지금 습관이 얼마나 오래됐는지, 수업 사이에 얼마나 연습하는지에 따라 달라져요.",
  },
  {
    q: "노래를 한 번도 배운 적이 없고, 음치 같아요.",
    a: "괜찮아요. 처음 오시는 분들 대부분이 그렇게 말씀하세요. 음정이 흔들리는 건 연결의 문제인 경우가 많아서, 짧은 음을 맞추는 연습부터 차근차근 시작해요.",
  },
  {
    q: "나이가 있어도 보컬레슨을 시작할 수 있나요?",
    a: "네. 시선뮤직은 성인만 가르쳐요. 소리는 나이보다 그동안 써 온 습관의 영향을 더 많이 받아서, 습관을 바꾸는 연습은 언제 시작해도 의미가 있어요.",
  },
  {
    q: "보컬레슨 비용은 얼마인가요?",
    a: `시선뮤직 주 1회 50분 1:1 레슨은 월 ${SIGNATURE ? formatPrice(SIGNATURE.price) : ""}이고, 매일 루틴과 코치 피드백을 받는 데일리는 월 ${DAILY ? formatPrice(DAILY.price) : ""}부터예요. 모든 금액은 VAT 포함이에요. 어떤 구성이 맞는지는 30분 무료 상담에서 소리를 듣고 같이 정해요.`,
  },
  {
    q: "분당에서 멀리 사는데 받을 수 있나요?",
    a: "1:1 레슨은 성남시 분당구 스튜디오에서 해요. 오시기 어렵다면 매일 루틴을 녹음으로 주고받는 데일리로 시작하실 수 있어요. 일주일에 한 번, 원장이 한 주치 녹음을 직접 듣고 방향을 잡아 드려요.",
  },
  {
    q: "1:1 보컬레슨과 그룹 수업은 무엇이 다른가요?",
    a: "그룹 수업은 비용이 낮고 함께 부르는 재미가 있어요. 1:1은 수업 시간 전체를 내 소리의 원인을 찾고 고치는 데 써요. 고음이나 목조임처럼 원인이 사람마다 다른 문제라면 1:1이 빠른 편이에요.",
  },
];

const structuredData = [
  buildBreadcrumb(PAGE_PATH, [{ name: "보컬트레이닝", path: PAGE_PATH }]),
  buildServiceSchema({
    path: PAGE_PATH,
    name: "보컬트레이닝 · 성인 1:1 보컬레슨",
    serviceType: "보컬트레이닝",
    description: PAGE_DESCRIPTION,
  }),
  buildFaqSchema(PAGE_PATH, FAQ),
];

export default function VocalTrainingPage() {
  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
      />
      <SiteHeader />
      <div className={styles.inner}>
        <nav className={styles.breadcrumb} aria-label="브레드크럼">
          <Link href="/">홈</Link> <span aria-hidden>›</span> 보컬트레이닝
        </nav>

        <header className={styles.hero}>
          <span className={styles.kicker}>VOCAL TRAINING</span>
          <h1 className={styles.title}>
            보컬트레이닝 · 보컬레슨
            <br />
            무엇을 배우고 어떻게 고를까
          </h1>
          <p className={styles.lead}>
            노래방에서 마이크를 넘기던 순간, 녹음한 내 목소리가 낯설게 들리던 순간 때문에 보컬레슨을
            알아보는 분이 많아요. 보컬트레이닝에서 실제로 무엇을 배우는지, 어떤 순서로 진행되는지,
            비용과 선생님은 무엇을 보고 고르면 되는지 세타쓴의 시선뮤직 수업을 기준으로 정리했어요.
          </p>
        </header>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>보컬트레이닝과 보컬레슨, 같은 말일까요</h2>
          <p className={styles.sectionBody}>
            대부분 같은 뜻으로 써요. 굳이 나누면 <strong>보컬트레이닝</strong>은 호흡과 발성처럼
            소리를 내는 몸을 훈련하는 쪽에, <strong>보컬레슨</strong>은 곡을 부르는 법을 배우는 쪽에
            무게가 실린 말이에요. 몸이 바뀌지 않으면 곡에서 같은 자리가 계속 막히고, 곡으로 옮기지
            않으면 연습 소리로만 남아요. 그래서 시선뮤직 1:1 수업은 한 시간 안에서 두 가지를 같이 해요.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>보컬트레이닝에서 배우는 다섯 가지</h2>
          <p className={styles.sectionBody}>
            사람마다 막히는 곳은 달라도, 수업에서 다루는 영역은 크게 다섯 가지예요. 순서대로 다
            배우기보다 지금 가장 막히는 곳에서 시작해요.
          </p>
          <div className={styles.grid}>
            {LEARN_CARDS.map((card) => (
              <div key={card.label} className={styles.card}>
                <span className={styles.cardLabel}>{card.label}</span>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardDesc}>
                  {card.desc}{" "}
                  <Link className={styles.inlineLink} href={card.href}>
                    {card.linkLabel}
                  </Link>
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>보컬트레이닝은 이런 순서로 진행돼요</h2>
          <ol className={styles.steps}>
            {PROCESS_STEPS.map((item) => (
              <li key={item.step} className={styles.card}>
                <span className={styles.cardLabel}>STEP {item.step}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.desc}</p>
              </li>
            ))}
          </ol>
          <p className={styles.sectionBody}>
            고음에서 목이 조이거나 숨이 먼저 떨어지는 게 가장 큰 고민이라면{" "}
            <Link className={styles.inlineLink} href="/vocal-correction">
              발성교정 레슨 안내
            </Link>
            를, 취미로 처음 시작하신다면{" "}
            <Link className={styles.inlineLink} href="/adult-vocal-lesson">
              성인 · 취미 보컬레슨 안내
            </Link>
            를 먼저 보셔도 좋아요.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>보컬레슨 비용, 무엇을 보고 비교할까</h2>
          <p className={styles.sectionBody}>
            보컬레슨 가격은 곳마다 차이가 커요. 한 달 금액만 나란히 놓으면 비교가 잘 안 돼요. 한 번
            수업이 몇 분인지, 그 시간이 온전히 내 소리에 쓰이는 1:1인지, 원장이 직접 가르치는지,
            수업 사이 연습을 누가 봐 주는지를 같이 보세요.{" "}
            <Link
              className={styles.inlineLink}
              href="/guide/local-bundang/bundang-vocal-lesson-cost"
            >
              보컬레슨 비용을 비교하는 법
            </Link>
            에 기준을 자세히 정리했어요.
          </p>
          <ul className={styles.checklist}>
            {SIGNATURE ? (
              <li>
                1:1 레슨 · 주 1회 50분 — 월 {formatPrice(SIGNATURE.price)}
                {SIGNATURE.commitPrice && SIGNATURE.commitMonths
                  ? ` (${SIGNATURE.commitMonths}개월 정기결제 시 월 ${formatPrice(SIGNATURE.commitPrice)})`
                  : ""}
                . 모든 수업을 원장이 직접 해요.{" "}
                <Link className={styles.inlineLink} href="/signature">
                  자세히 보기
                </Link>
              </li>
            ) : null}
            {DAILY ? (
              <li>
                데일리 · 매일 루틴 + 주 1회 코치 피드백 — 월 {formatPrice(DAILY.price)}
                {DAILY_FEEDBACK ? `, 매일 피드백은 월 ${formatPrice(DAILY_FEEDBACK.price)}` : ""}.{" "}
                <Link className={styles.inlineLink} href="/spark">
                  자세히 보기
                </Link>
              </li>
            ) : null}
            <li>첫 상담 30분은 무료예요. 모든 금액은 VAT 포함이에요.</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>보컬트레이닝 선생님 고르는 기준</h2>
          <ol className={styles.checklist}>
            {CHOOSE_CHECKS.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ol>
          <p className={styles.sectionBody}>
            기간이 얼마나 걸리는지 궁금하다면{" "}
            <Link
              className={styles.inlineLink}
              href="/guide/vocal-correction-guide/vocal-lesson-how-long"
            >
              보컬레슨 몇 달 받아야 달라질까
            </Link>
            를, 발성교정 수업을 고르는 기준은{" "}
            <Link
              className={styles.inlineLink}
              href="/guide/vocal-correction-guide/choosing-vocal-training"
            >
              발성교정 레슨 고르는 기준 5가지
            </Link>
            를 참고하세요.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>어디서 받을 수 있나요</h2>
          <p className={styles.sectionBody}>
            1:1 레슨은 성남시 분당구 스튜디오에서 해요. 정자·서현·수내와 판교, 가까운 용인
            수지·죽전에서도 다니고 계세요. 과정과 비용은{" "}
            <Link className={styles.inlineLink} href="/bundang-vocal-lesson">
              분당 보컬레슨 안내
            </Link>
            에 한 페이지로 정리해 두었어요. 스튜디오까지 오시기 어렵다면, 매일 루틴을 녹음으로
            주고받는{" "}
            <Link className={styles.inlineLink} href="/spark">
              데일리
            </Link>
            로 먼저 시작하실 수 있어요.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>혼자 먼저 해 보고 싶다면</h2>
          <p className={styles.sectionBody}>
            레슨 전에 혼자 해 볼 수 있는 연습도 많아요. 시선뮤직 발성 가이드에서 순서대로 따라 해
            보시고, 몇 주째 같은 곳에서 막힌다면 그때 소리를 들려주세요.
          </p>
          <ul className={styles.checklist}>
            {SOLO_GUIDES.map((item) => (
              <li key={item.href}>
                <Link className={styles.inlineLink} href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className={styles.inlineLink} href="/guide">
                발성 가이드 전체 보기
              </Link>
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            가르치는 사람 — 보컬트레이너 세타쓴(서영빈)
          </h2>
          <p className={styles.sectionBody}>
            시선뮤직의 1:1 보컬트레이닝은 모두 원장 <strong>세타쓴(서영빈)</strong>이 직접 해요.
            유튜브 세타쓴 채널에서 설명하는 방법을 수업에서 그대로 잡아 드려요. 수업 전에 영상으로
            설명 방식과 소리를 먼저 들어 보셔도 좋아요.
          </p>
          <div className={styles.profileLinks}>
            <Link className={styles.profileLink} href="/coach">
              원장 소개 · 경력
            </Link>
            <Link className={styles.profileLink} href="/reviews">
              수강생 후기
            </Link>
            <a
              className={styles.profileLink}
              href="https://www.youtube.com/@thetasonwillcreate"
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube에서 소리 확인하기
            </a>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>자주 묻는 질문</h2>
          {FAQ.map((item) => (
            <div key={item.q} className={styles.faqItem}>
              <h3 className={styles.faqQ}>{item.q}</h3>
              <p className={styles.faqA}>{item.a}</p>
            </div>
          ))}
        </section>

        <ReviewHighlights servicePath={PAGE_PATH} styles={styles} />

        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>내 소리가 어디서 막히는지부터 들어 볼게요</h2>
          <p className={styles.ctaDesc}>
            30분 무료 상담에서 원장이 직접 소리를 듣고, 어떤 보컬트레이닝이 맞을지 같이 정해요.
          </p>
          <KickoffCtaLink className={styles.ctaBtn} source="landing:vocal-training" />
          <Link className={styles.homeLink} href="/diagnosis">
            먼저 3분 무료 발성 진단 해보기
          </Link>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
