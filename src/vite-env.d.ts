/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_STRIPE_PUBLIC_KEY: string
  readonly VITE_HUGGINGFACE_API_KEY: string
  readonly VITE_OPENAI_API_KEY?: string
  readonly VITE_ADSENSE_ID?: string
  readonly VITE_APP_NAME: string
  readonly VITE_APP_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
