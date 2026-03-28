/**
 * Central place for public (Vite) env reads so missing keys fail fast in dev.
 */
export function requireEnv(key: keyof ImportMetaEnv): string {
  const value = import.meta.env[key];
  if (value == null || value === "") {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
}
