declare module '@pagefind/default-ui' {
  export interface PagefindUIOptions {
    element?: string | HTMLElement
    showSubResults?: boolean
    translations?: Record<string, string>
  }
  export class PagefindUI {
    constructor(options: PagefindUIOptions)
    destroy(): void
  }
}
