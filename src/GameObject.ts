import type { Player } from "./Player";

export interface GameObject {
  position: { x: number; y: number };
  width: number;
  height: number;
  disabled?: boolean;
  update?(player: Player, objects: GameObject[], delta: number): void;
  draw(ctx: CanvasRenderingContext2D): void;
}