import { win } from "./main";
import type { Platform } from "./Platform";
import type { Spike } from "./Spike";

export class Player {
  position = { x: 0, y: 0 };
  velocity = { x: 0, y: 0 };
  width = 100;
  height = 100;
  onGround = false;
  goal: {
    x: number;
    y: number;
  }

  constructor(goal: { x: number; y: number; }) {
    this.goal = goal;
  }

  get bottom() { return this.position.y + this.height; }
  set bottom(v: number) { this.position.y = v - this.height; }

  get right() { return this.position.x + this.width; }
  set right(v: number) { this.position.x = v - this.width; }

  update({ platforms, spikes }: { platforms: Platform[], spikes: Spike[] }) {
    this.velocity.y += 1; // gravity
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;

    this.onGround = false;

    for (const p of platforms) {
      const nextX = this.position.x + this.velocity.x;
      const nextY = this.position.y + this.velocity.y;

      // AABB check for next frame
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

        // Find smallest penetration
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

        if (collide) {
          console.log("Hit spike!");
          this.position = { x: 0, y: 0 }; // respawn
          this.velocity = { x: 0, y: 0 };
        }
      }
    }

    // ground check
    if (this.bottom >= innerHeight + 200) {
      this.position = { x: 100, y: 100 }
    }

    if (
      this.right >= this.goal.x
    ) win();
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = "red";
    ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
  }
}