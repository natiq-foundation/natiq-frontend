/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

interface ImportMetaEnv {
  readonly VITE_BASE_DOMAIN: string
  readonly VITE_API_URLS?: string
  readonly VITE_ENABLE_PWA_INSTALL_POPUP?: string
  readonly VITE_APP_QURAN?: string
  readonly VITE_APP_BLOG?: string
  readonly VITE_APP_SPONSOR?: string
  readonly VITE_APP_DEV?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
