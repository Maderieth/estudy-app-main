if (
  !process.env.EXPO_PUBLIC_TURSO_DB_URL ||
  !process.env.EXPO_PUBLIC_TURSO_DB_AUTH_TOKEN ||
  !process.env.EXPO_PUBLIC_TURSO_DB_URL_DEV ||
  !process.env.EXPO_PUBLIC_TURSO_DB_AUTH_TOKEN_DEV
) {
  throw new Error('Turso DB URL and Auth Token must be set in .env.local');
}
const is_DEV = process.env.NODE_ENV === 'development'

export const tursoOptions = {
  url: (is_DEV ? process.env.EXPO_PUBLIC_TURSO_DB_URL_DEV : process.env.EXPO_PUBLIC_TURSO_DB_URL) as string,
  authToken: (is_DEV ? process.env.EXPO_PUBLIC_TURSO_DB_AUTH_TOKEN_DEV : process.env.EXPO_PUBLIC_TURSO_DB_AUTH_TOKEN) as string,
};
