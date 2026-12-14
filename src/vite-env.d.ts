/// <reference types="vite/client" />

declare module "livephotoskit" {
  export interface PlayerOptions {
    photoSrc?: string
    videoSrc?: string
    proactivelyLoadsVideo?: boolean
  }

  export class Player {
    constructor(element: HTMLElement | null, options?: PlayerOptions)
    play(): boolean
    pause(): void
    stop(): void
  }
}

declare module "masonry-layout" {
  export interface MasonryOptions {
    itemSelector?: string
    columnWidth?: string | number
    transitionDuration?: string | number
    horizontalOrder?: boolean
  }

  export default class Masonry {
    constructor(element: Element | string, options?: MasonryOptions)
    layout(): void
    reloadItems(): void
    destroy(): void
  }
}
