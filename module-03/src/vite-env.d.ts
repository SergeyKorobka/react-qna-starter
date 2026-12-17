// Крок 2. Замініть unknown на тип змінної оточення.
// Тут потрібен саме interface: тільки ним можна доповнити вбудований тип Vite.
interface ImportMetaEnv {
  readonly VITE_API_URL: unknown;
}
