import { Eyebrow } from './Site';

// 自社サービス「ジシャLABO」への誘導セクション。バナー全体が1つのリンクになる（.jl-cta::after が全面を覆う）。
const url = 'https://jisha-labo.vercel.app/';

// アプリ名はジシャLABO本体の表記に合わせる。
const apps: [string, string, number, number][] = [
  ['qr', 'QRコード', 117, 112],
  ['quote-invoice', '見積・請求書', 103, 116],
  ['calendar', '予定表', 131, 117],
  ['daily-report', '日報', 116, 125],
  ['work-report', '作業報告書', 116, 124],
  ['shifts', 'シフト表', 136, 118],
  ['expenses', '経費精算', 110, 113],
  ['bulletin', '社内掲示板', 145, 116],
];

// バナーの前に置く「よくある悩み」。乗り換え・統一・新規導入の3つの入口。
type WorryIcon = 'fees' | 'scattered' | 'paper';
const worries: [string, string[], string, WorryIcon, string][] = [
  ['乗り換え', ['毎月の利用料が、', 'サービスの数だけ増えていく。'], '勤怠、請求書、日報。別々に契約している月額を、見直したい。', 'fees', 'lavender'],
  ['まとめたい', ['アプリごとに、', 'ログインも画面もばらばら。'], 'どこに何があるか分かりにくく、社内で使われない。', 'scattered', 'mint'],
  ['はじめて', ['紙とExcelのまま。でも、', '費用をかけて失敗したくない。'], 'まずは無料で、必要なものだけ試したい。', 'paper', 'peach'],
];

// 悩みカードと見出しの絵。HPのアイコンと同じ、64マス・墨色2.2の線・淡い塗り。
const ink = '#20211f';
function WorryArt({ name }: { name: WorryIcon | 'worry' }) {
  const line = { stroke: ink, strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
    {name === 'worry' && <g {...line}>
      <circle cx="30" cy="35" r="19" fill="#ffeadf" />
      <path d="M21 29l6 2M39 29l-6 2" />
      <circle cx="24" cy="35" r="1.4" fill={ink} />
      <circle cx="36" cy="35" r="1.4" fill={ink} />
      <path d="M24 45c2-2.4 4-2.4 6 0s4 2.4 6 0" />
      <path d="M52 8c3.4 4.6 5 7.6 5 10a5 5 0 0 1-10 0c0-2.4 1.6-5.4 5-10z" fill="#deefe7" />
    </g>}
    {name === 'fees' && <g {...line}>
      <rect x="6" y="10" width="32" height="21" rx="3" fill="#e6dff9" />
      <rect x="15" y="20" width="32" height="21" rx="3" fill="#deefe7" />
      <rect x="24" y="30" width="34" height="24" rx="3" fill="#fff" />
      <path d="M36 36l5 6 5-6M41 42v8M36.5 44.5h9M36.5 48h9" />
    </g>}
    {name === 'scattered' && <g {...line}>
      <g transform="rotate(-10 18 20)"><rect x="6" y="10" width="24" height="19" rx="2.5" fill="#deefe7" /><path d="M6 16h24" /></g>
      <g transform="rotate(9 46 22)"><rect x="34" y="12" width="24" height="19" rx="2.5" fill="#e6dff9" /><path d="M34 18h24" /></g>
      <g transform="rotate(5 22 46)"><rect x="9" y="36" width="24" height="19" rx="2.5" fill="#ffeadf" /><path d="M9 42h24" /></g>
      <path d="M44 41.5a5 5 0 1 1 6.5 4.8c-1.400.5-1.5 1.5-1.5 3.200" />
      <circle cx="49" cy="54.5" r=".8" fill={ink} />
    </g>}
    {name === 'paper' && <g {...line}>
      <path d="M12 8h24l10 10v38H12z" fill="#fff" />
      <path d="M36 8v10h10" fill="#ffeadf" />
      <path d="M18 27h22M18 35h22M18 43h22M25.5 27v16M33 27v16" />
      <path d="M44 52l12-12 4 4-12 12-5 1z" fill="#e4edbd" />
    </g>}
  </svg>;
}

export default function JishaLaboBanner() {
  return <section id="jisha-labo" className="jl-section wrap reveal" aria-labelledby="jl-heading">
    <Eyebrow en="OUR PRODUCT">自社サービス</Eyebrow>
    <div className="jl-worries">
      <h2><WorryArt name="worry" /><span>こんな<em>お悩み</em>、<span>ありませんか。</span></span></h2>
      <ul>{worries.map(([tag, title, text, icon, color]) => <li key={tag}>
        <div className={`jl-worry-art ${color}`}><WorryArt name={icon} /></div>
        <span>{tag}</span>
        <strong>{title.map(part => <span key={part}>{part}</span>)}</strong>
        <p>{text}</p>
      </li>)}</ul>
      <p className="jl-bridge"><span><span>業務アプリをひとつの場所にまとめて、</span><span>無料から始められます。</span></span><span className="jl-bridge-arrow" aria-hidden="true">↓</span></p>
    </div>
    <div className="jl-panel">
      <div className="jl-stage">
        <img className="jl-character" src="/assets/jisha-labo/character.webp" width="527" height="486" alt="" loading="lazy" />
        <img className="jl-wordmark" src="/assets/jisha-labo/logo.webp" width="741" height="160" alt="ジシャLABO" loading="lazy" />
        <img className="jl-bubble" src="/assets/jisha-labo/bubble.webp" width="884" height="333" alt="えーーーっ！これ、無料なの!?" loading="lazy" />
        <div className="jl-copy">
          <h2 id="jl-heading"><span>会社の業務アプリを、</span><span><em>ひとつの場所</em>に。</span></h2>
          <p><span>必要なアプリだけ選んで使える、</span><span>AJOBの自社サービスです。</span></p>
        </div>
      </div>
      <div className="jl-apps">
        <p className="jl-apps-label"><span>アプリの一例</span></p>
        <ul>{apps.map(([icon, name, w, h]) => <li key={icon}>
          <img src={`/assets/jisha-labo/icon-${icon}.webp`} width={w} height={h} alt="" loading="lazy" />
          <strong>{name}</strong>
        </li>)}</ul>
        <a className="jl-cta" href={url} target="_blank" rel="noreferrer">無料アプリを見てみる<span className="sr-only">（ジシャLABOを別タブで開く）</span><span className="jl-cta-arrow" aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>;
}
