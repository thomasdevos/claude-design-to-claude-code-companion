// Node APIs used by the source check in this browser project.
declare module 'node:fs' {
  export function readdirSync(path: string, options: { recursive: true }): string[]
  export function readFileSync(path: string, encoding: 'utf8'): string
}

declare module 'node:path' {
  export function dirname(path: string): string
  export function join(...paths: string[]): string
}

declare module 'node:url' {
  export function fileURLToPath(url: string): string
}
