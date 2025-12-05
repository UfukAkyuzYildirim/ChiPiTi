/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CHAT_CIPITI_API?: string;
  readonly VITE_CHAT_CIPITI_KEY?: string;
  readonly VITE_CHAT_CIPITI_MOCKS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
