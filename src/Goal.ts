export class Goal {
  x: number;
  y: number;
  image = new Image();
  size = 100;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.image.src = '/goal.png';
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.drawImage(this.image, this.x, this.y, this.size, this.size);
  }
}
