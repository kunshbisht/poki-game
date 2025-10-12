import type { GameObject } from "./GameObject";

export class TextObj implements GameObject {
  position: { x: number; y: number; };
  width: number;
  height: number;
  text: string;

  constructor(x: number, y: number, text: string) {
    this.position = { x, y };
    this.width = this.height = 0;
    this.text = text;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.font = '15px myFont';
    ctx.fillStyle = 'black';
    ctx.fillText(this.text, this.position.x, this.position.y);
  }
}
