export class Spike {
  position: { x: number; y: number };
  size: number;

  constructor(x: number, y: number, size = 50) {
    this.position = { x, y };
    this.size = size;
  }

  get left() { return this.position.x; }
  get right() { return this.position.x + this.size; }
  get top() { return this.position.y - this.size; }
  get bottom() { return this.position.y; }

  draw(ctx: CanvasRenderingContext2D) {
    const { x, y } = this.position;
    const s = this.size;
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + s / 2, y - s);
    ctx.lineTo(x + s, y);
    ctx.closePath();
    ctx.fill();
  }
}