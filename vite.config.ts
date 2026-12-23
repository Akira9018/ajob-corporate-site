import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // コラムの「いいね」の保存先。記事の取得（scripts/fetch-journal.mjs）と同じ環境変数を使う。
  // 埋め込むのはこの2つだけで、どちらも公開してよい値（公開用のキー）。未設定のときは、いいねボタンを出さない。
  const env = loadEnv(mode, '.', 'SUPABASE_')
  return {
    plugins: [react()],
    define: {
      __LIKES_URL__: JSON.stringify(env.SUPABASE_URL ?? ''),
      __LIKES_KEY__: JSON.stringify(env.SUPABASE_ANON_KEY ?? ''),
    },
  }
})
