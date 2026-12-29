import { readFile } from 'node:fs/promises'

interface Config { port: number }
let cached: Config | null = null

// Read once at startup, then kept in memory
export async function loadConfig(): Promise<Config> {
  if (!cached) {
    const text = await readFile('config.json', 'utf8')
    cached = JSON.parse(text) as Config
  }
  return cached
}
