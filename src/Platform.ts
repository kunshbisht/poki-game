import type { GameObject } from "./GameObject";
import type { Player } from "./Player";

export class Platform implements GameObject {
  position: { x: number; y: number };
  width: number;
  height: number;

  constructor(x: number, y: number, width: number, height: number) {
    this.position = { x, y };
    this.width = width;
    this.height = height;
  }

  get top() { return this.position.y; }
  get bottom() { return this.position.y + this.height; }
  get left() { return this.position.x; }
  get right() { return this.position.x + this.width; }

  update(player: Player, _objects: GameObject[], delta: number): void {
    const vx = player.velocity.x;
    const vy = player.velocity.y;
    const nextX = player.position.x + vx * delta;
    const nextY = player.position.y + vy * delta;

    if (
      nextX < this.right &&
      nextX + player.width > this.left &&
      nextY < this.bottom &&
      nextY + player.height > this.top
    ) {
      const dxLeft = this.right - player.position.x;
      const dxRight = this.left - (player.position.x + player.width);
      const dyTop = this.top - (player.position.y + player.height);
      const dyBottom = this.bottom - player.position.y;

      const absX = Math.min(Math.abs(dxLeft), Math.abs(dxRight));
      const absY = Math.min(Math.abs(dyTop), Math.abs(dyBottom));

      if (absX < absY) {
        player.position.x = Math.abs(dxLeft) < Math.abs(dxRight)
          ? this.right
          : this.left - player.width;
        player.velocity.x = 0;
      } else {
        player.position.y = Math.abs(dyTop) < Math.abs(dyBottom)
          ? this.top - player.height
          : this.bottom;
        player.velocity.y = 0;
        player.onGround = player.position.y === this.top - player.height;
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = "lightgray";
    ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
  }
}