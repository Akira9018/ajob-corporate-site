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
const worries: [string, string[], string][] = [
  ['乗り換え', ['毎月の利用料が、', 'サービスの数だけ増えていく。'], '勤怠、請求書、日報。別々に契約している月額を、そろそろ見直したい。'],
  ['まとめたい', ['アプリごとに、', 'ログインも画面もばらばら。'], 'どこに何があるのか分かりにくく、社内でなかなか使われない。'],
  ['はじめて', ['紙とExcelのまま。でも、', '費用をかけて失敗したくない。'], 'まずは無料で、必要なものだけ試してみたい。'],
];

export default function JishaLaboBanner() {
  return <section id="jisha-labo" className="jl-section wrap reveal" aria-labelledby="jl-heading">
    <Eyebrow en="OUR PRODUCT">自社サービス</Eyebrow>
    <div className="jl-worries">
      <h2>こんなお悩み、ありませんか。</h2>
      <ul>{worries.map(([tag, title, text]) => <li key={tag}>
        <span>{tag}</span>
        <strong>{title.map(part => <span key={part}>{part}</span>)}</strong>
        <p>{text}</p>
      </li>)}</ul>
      <p className="jl-bridge"><span><span>業務アプリをひとつの場所にまとめて、</span><span>無料から始められます。</span></span><span className="jl-bridge-arrow" aria-hidden="true">↓</span></p>
    </div>
    <div className="jl-panel">
      <div className="jl-stage">
        <img className="jl-character" src="/assets/jisha-labo/character.webp" width="527" height="486" alt="" loading="lazy" />
        <img className="jl-wordmark" src="/assets/jisha-labo/wordmark.webp" width="322" height="82" alt="ジシャLABO" loading="lazy" />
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
