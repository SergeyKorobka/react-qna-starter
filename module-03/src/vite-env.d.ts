// Крок 1. Замініть unknown на тип змінних оточення.
// Тут потрібен саме interface: тільки ним можна доповнити вбудований тип Vite.
interface ImportMetaEnv {
  readonly VITE_API_URL: unknown;
  readonly VITE_API_TOKEN: unknown;
}
