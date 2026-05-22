import { defineConfig } from 'drizzle-kit'

function normalizeSqliteUrl(filename: string): string {
  return filename.startsWith('file:') ? filename : `file:${filename}`
}

export default defineConfig({
  schema: './src/schema/index.ts',
  out: './drizzle',
  dialect: 'sqlite',
  dbCredentials: {
    url: normalizeSqliteUrl(process.env.SQLITE_FILE ?? '../server/info-radar.sqlite'),
  },
})
