// 自社サービス「ジシャLABO」への誘導セクション。バナー全体が1つのリンクになる（.jl-cta::after が全面を覆う）。
const url = 'https://jisha-labo.vercel.app/';

// アプリ名はジシャLABO本体の表記に合わせる。
const apps: [string, string, string, number, number][] = [
  ['qr', 'QRコード', 'URLをQRコードに', 117, 112],
  ['quote-invoice', '見積・請求書', '書類を作成', 103, 116],
  ['calendar', '予定表', '予定を確認', 131, 117],
  ['daily-report', '日報', '日々の仕事を記録', 116, 125],
  ['work-report', '作業報告書', '現場作業を報告', 116, 124],
  ['shifts', 'シフト表', '勤務予定を管理', 136, 118],
  ['expenses', '経費精算', '立替経費を申請', 110, 113],
  ['bulletin', '社内掲示板', '社内のお知らせ', 145, 116],
];

export default function JishaLaboBanner() {
  return <section id="jisha-labo" className="jl-section wrap reveal" aria-labelledby="jl-heading">
    <div className="jl-panel">
      <div className="jl-stage">
        <img className="jl-character" src="/assets/jisha-labo/character.webp" width="527" height="486" alt="" loading="lazy" />
        <img className="jl-wordmark" src="/assets/jisha-labo/wordmark.webp" width="322" height="82" alt="ジシャLABO" loading="lazy" />
        <img className="jl-bubble" src="/assets/jisha-labo/bubble.webp" width="884" height="333" alt="えーーーっ！これ、無料なの!?" loading="lazy" />
        <div className="jl-copy">
          <h2 id="jl-heading"><span>会社の業務アプリを、</span><span><em>ひとつの場所</em>に。</span></h2>
          <p><span>必要なアプリだけ選んで、</span><span>会社の仕事に使えるサービスです。</span></p>
        </div>
      </div>
      <div className="jl-apps">
        <p className="jl-apps-label"><span>アプリの一例</span></p>
        <ul>{apps.map(([icon, name, text, w, h]) => <li key={icon}>
          <img src={`/assets/jisha-labo/icon-${icon}.webp`} width={w} height={h} alt="" loading="lazy" />
          <strong>{name}</strong>
          <span>{text}</span>
        </li>)}</ul>
        <a className="jl-cta" href={url} target="_blank" rel="noreferrer">無料アプリを見てみる<span className="sr-only">（ジシャLABOを別タブで開く）</span><span className="jl-cta-arrow" aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>;
}
