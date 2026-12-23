// コラムの「いいね」。保存先は基幹システム（ajob-portal の Supabase）で、公開用の関数を通して読み書きする。
// 同じブラウザからは1記事につき1回。ブラウザの区別は、このサイトが作る乱数のID（localStorage に保存）で行う。
// 接続先（url / key）が空のときは、ボタン自体を出さない。
export interface LikesConfig { url: string; key: string; site: string }
type Store = Pick<Storage, 'getItem' | 'setItem'>;
type Fetch = typeof fetch;

const VISITOR_KEY = 'ajob:visitor';
const LIKED_KEY = 'ajob:liked';

export function isConfigured(cfg: LikesConfig) {
  return Boolean(cfg.url && cfg.key);
}

/** このブラウザのID。無ければ作って保存する。 */
export function visitorId(store: Store, newId: () => string = () => crypto.randomUUID()): string {
  const saved = store.getItem(VISITOR_KEY);
  if (saved)
    return saved;
  const id = newId();
  store.setItem(VISITOR_KEY, id);
  return id;
}

function likedSlugs(store: Store): string[] {
  try {
    const parsed: unknown = JSON.parse(store.getItem(LIKED_KEY) ?? '[]');
    return Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === 'string') : [];
  }
  catch {
    return [];
  }
}

export function isLiked(store: Store, slug: string) {
  return likedSlugs(store).includes(slug);
}

export function rememberLike(store: Store, slug: string, liked: boolean) {
  const rest = likedSlugs(store).filter(s => s !== slug);
  store.setItem(LIKED_KEY, JSON.stringify(liked ? [...rest, slug] : rest));
}

async function rpc(cfg: LikesConfig, name: string, body: Record<string, unknown>, fetcher: Fetch): Promise<number> {
  const res = await fetcher(`${cfg.url.replace(/\/$/, '')}/rest/v1/rpc/${name}`, {
    method: 'POST',
    headers: { apikey: cfg.key, Authorization: `Bearer ${cfg.key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok)
    throw new Error(`HTTP ${res.status}`);
  const count: unknown = await res.json();
  if (typeof count !== 'number')
    throw new Error('unexpected response');
  return count;
}

export function fetchLikeCount(cfg: LikesConfig, slug: string, fetcher: Fetch = fetch) {
  return rpc(cfg, 'article_like_count', { p_site_slug: cfg.site, p_article_slug: slug }, fetcher);
}

/** いいねを付ける／取り消す。変更後のいいね数を返す。 */
export function sendLike(cfg: LikesConfig, slug: string, visitor: string, liked: boolean, fetcher: Fetch = fetch) {
  return rpc(cfg, 'set_article_like', { p_site_slug: cfg.site, p_article_slug: slug, p_visitor: visitor, p_liked: liked }, fetcher);
}
