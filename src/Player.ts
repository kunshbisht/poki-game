import { reset, win } from "./main";
import type { Platform } from "./Platform";
import type { Spike } from "./Spike";

export class Player {
  position = { x: 0, y: 0 };
  velocity = { x: 0, y: 0 };
  width = 62.5;
  height = 100;
  onGround = false;
  goal: { x: number; y: number };
  image: HTMLImageElement;
  frameTimer = 0;
  currentFrame = 0;
  scaleX = 1;

  constructor(goal: { x: number; y: number }) {
    this.goal = goal;
    this.image = new Image();
    this.image.src = "/player.png";
  }

  get bottom() { return this.position.y + this.height; }
  set bottom(v: number) { this.position.y = v - this.height; }

  get right() { return this.position.x + this.width; }
  set right(v: number) { this.position.x = v - this.width; }

  update({ platforms, spikes }: { platforms: Platform[], spikes: Spike[] }) {
    this.velocity.y += 1;
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;

    this.onGround = false;

    for (const p of platforms) {
      const nextX = this.position.x + this.velocity.x;
      const nextY = this.position.y + this.velocity.y;

      if (
        nextX < p.right &&
        nextX + this.width > p.left &&
        nextY < p.bottom &&
        nextY + this.height > p.top
      ) {
        const dxLeft = p.right - this.position.x;
        const dxRight = p.left - (this.position.x + this.width);
        const dyTop = p.top - (this.position.y + this.height);
        const dyBottom = p.bottom - this.position.y;

        const absX = Math.min(Math.abs(dxLeft), Math.abs(dxRight));
        const absY = Math.min(Math.abs(dyTop), Math.abs(dyBottom));

        if (absX < absY) {
          this.position.x = Math.abs(dxLeft) < Math.abs(dxRight) ? p.right : p.left - this.width;
          this.velocity.x = 0;
        } else {
          this.position.y = Math.abs(dyTop) < Math.abs(dyBottom) ? p.top - this.height : p.bottom;
          this.velocity.y = 0;
          this.onGround = this.position.y === p.top - this.height;
        }
      }
    }

    if (spikes) {
      for (const s of spikes) {
        const collide =
          this.position.x < s.right &&
          this.position.x + this.width > s.left &&
          this.position.y < s.bottom &&
          this.position.y + this.height > s.top;

        if (collide) reset();
      }
    }

    if (this.bottom >= 500) reset();
    if (this.right >= this.goal.x && this.bottom >= this.goal.y) win();
  }

  updateAnimation(delta: number) {
    const IDLE = 0;
    const WALK1 = 1;
    const WALK2 = 2;

    if (this.velocity.x) {
      // loop walking frames
      this.frameTimer += delta;
      if (this.frameTimer > 0.1 || this.currentFrame === IDLE) {
        this.currentFrame = this.currentFrame === WALK2 ? WALK1 : WALK2;
        this.frameTimer = 0;
      }
    } else {
      this.currentFrame = IDLE;
      this.frameTimer = 0;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    const frameWidth = 10;
    const frameHeight = 16;

    const scale = this.height / frameHeight;
    const drawWidth = frameWidth * scale;
    const drawHeight = frameHeight * scale;

    ctx.save();
    ctx.translate(this.position.x + this.width / 2, this.position.y + this.height / 2);
    this.scaleX = this.velocity.x < 0 ? -1 : this.velocity.x > 0 ? 1 : this.scaleX
    ctx.scale(this.scaleX, 1);

    ctx.drawImage(
      this.image,
      this.currentFrame * frameWidth, 0,
      frameWidth, frameHeight,
      -drawWidth / 2, -drawHeight / 2,
      drawWidth, drawHeight
    );

    ctx.restore();
  }
}
