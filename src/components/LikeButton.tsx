import { useEffect, useState } from 'react';
import { trackEvent } from '../analytics';
import { fetchLikeCount, isConfigured, isLiked, rememberLike, sendLike, visitorId, type LikesConfig } from '../likes';

const config: LikesConfig = { url: __LIKES_URL__, key: __LIKES_KEY__, site: 'ajob-hp' };

/** コラムの末尾に置く「いいね」。数と押した状態は、表示後にブラウザ側で読み込む。 */
export default function LikeButton({ slug }: { slug: string }) {
  const [count, setCount] = useState<number | null>(null);
  const [liked, setLiked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!isConfigured(config))
      return;
    let active = true;
    try {
      setLiked(isLiked(localStorage, slug));
    }
    catch { /* 保存領域が使えないブラウザでは、未選択の表示のままにする */ }
    fetchLikeCount(config, slug).then(n => { if (active) setCount(n); }).catch(() => { });
    return () => { active = false; };
  }, [slug]);

  if (!isConfigured(config))
    return null;

  async function toggle() {
    const next = !liked;
    setBusy(true);
    setFailed(false);
    try {
      const n = await sendLike(config, slug, visitorId(localStorage), next);
      rememberLike(localStorage, slug, next);
      setLiked(next);
      setCount(n);
      if (next)
        trackEvent('article_like', { article_slug: slug });
    }
    catch {
      setFailed(true);
    }
    finally {
      setBusy(false);
    }
  }

  return <div className="article-like">
    <p>この記事は参考になりましたか？</p>
    <button type="button" className={liked ? 'like-button liked' : 'like-button'} aria-pressed={liked} disabled={busy} onClick={toggle}>
      <span className="like-heart" aria-hidden="true">{liked ? '♥' : '♡'}</span>
      <span>{liked ? 'いいね済み' : 'いいね'}</span>
      {count !== null && count > 0 && <span className="like-count">{count}<span className="sr-only">件</span></span>}
    </button>
    {failed && <p className="like-error" role="alert">送信できませんでした。時間をおいて、もう一度お試しください。</p>}
  </div>;
}
