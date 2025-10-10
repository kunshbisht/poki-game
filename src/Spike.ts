export class Spike {
  position: { x: number; y: number };
  size: number;
  image: HTMLImageElement;

  constructor(x: number, y: number, size = 50) {
    this.position = { x, y };
    this.size = size;
    this.image = new Image();
    this.image.src = "/spike.png"; // change path as needed
  }

  get left() { return this.position.x + this.size / 4; }
  get right() { return this.position.x + this.size * .75; }
  get top() { return this.position.y + this.size * .75; }
  get bottom() { return this.position.y + this.size / 4; }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.drawImage(this.image, this.position.x, this.position.y, this.size, this.size);
  }
}