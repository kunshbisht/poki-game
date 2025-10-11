export class Goal {
  x: number;
  y: number;
  image = new Image();
  size = 100;
  disabled = true;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.image.src = '/goal.png';
  }

  get bottom() { return this.y + this.size; }
  set bottom(v: number) { this.y = v - this.size; }
  

  get right() { return this.x + this.size; }
  set right(v: number) { this.x = v - this.size; }

  draw(ctx: CanvasRenderingContext2D) {
    if (this.disabled) return
    ctx.drawImage(this.image, this.x, this.y, this.size, this.size);
  }
}
