// neko-ts@0.0.7 ships its typings at dist/src/ but package.json points at
// dist/index.d.ts, so TypeScript can't find them. Minimal shim for what we use.
declare module "neko-ts" {
  export enum NekoSizeVariations {
    SMALL = 32,
    MEDIUM = 38,
    LARGE = 42,
  }

  export type SpriteSets = Record<string, [number, number][]>;

  export interface BreedConfig {
    src: string;
    spriteSets: SpriteSets;
    gap: number;
    cols: number;
    rows: number;
  }

  export interface NekoOptions {
    nekoId?: number;
    nekoSize?: NekoSizeVariations;
    speed?: number;
    animationSpeed?: number;
    origin?: { x: number; y: number };
    parent?: HTMLElement;
    defaultState?: "awake" | "sleep";
    breed?: BreedConfig;
  }

  export class Neko {
    constructor(options?: NekoOptions);
    readonly isAwake: boolean;
    readonly position: { x: number; y: number };
    sleep(): void;
    wake(): void;
    destroy(id?: number): void;
    setSpeed(speed: number): void;
  }
}

declare module "neko-ts/breeds/robot" {
  import type { BreedConfig } from "neko-ts";
  export const robot: BreedConfig;
}
