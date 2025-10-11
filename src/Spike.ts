import type { GameObject } from "./GameObject";
import type { Player } from "./Player";
import { reset } from "./main";

export class Spike implements GameObject {
  position: { x: number; y: number };
  width: number;
  height: number;
  image: HTMLImageElement;

  constructor(x: number, y: number, size = 50) {
    this.position = { x, y };
    this.width = size;
    this.height = size;
    this.image = new Image();
    this.image.src = "/spike.png";
  }

  get left() { return this.position.x + this.width / 4; }
  get right() { return this.position.x + this.width * 0.75; }
  get top() { return this.position.y + this.height * 0.75; }
  get bottom() { return this.position.y + this.height / 4; }

  update(player: Player) {
    const collide =
      player.position.x < this.right &&
      player.position.x + player.width > this.left &&
      player.position.y < this.bottom &&
      player.position.y + player.height > this.top;

    if (collide) reset();
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.drawImage(this.image, this.position.x, this.position.y, this.width, this.height);
  }
}
