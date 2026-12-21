/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_STYLISTS_CSV_URL?: string
  readonly VITE_SERVICES_CSV_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
