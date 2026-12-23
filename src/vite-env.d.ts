/// <reference types="vite/client" />

// いいねの保存先（基幹システムの公開用の接続先）。vite.config.ts がビルド時に埋め込む。
declare const __LIKES_URL__: string;
declare const __LIKES_KEY__: string;
