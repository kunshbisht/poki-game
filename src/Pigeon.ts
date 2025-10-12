import type { Goal } from "./Goal";
import { ctx, reset } from "./main";

export class Pigeon {
  position: { x: number; y: number };
  speed = 200;
  goal: Goal;
  image: HTMLImageElement;
  size = 100;
  scaleX = 1;

  frameWidth = 16;
  frameHeight = 16;
  currentFrame = 0;
  frameTimer = 0;
  totalFrames = 2;
  frameInterval = 0.5;

  constructor(goal: Goal, x = 0, y = -200) {
    this.position = { x, y };
    this.goal = goal;
    this.image = new Image();
    this.image.src = "/pigeon.png";
  }

  get right() { return this.position.x + this.size; }
  set right(v: number) { this.position.x = v - this.size; }

  update(delta: number) {
    // move pigeon
    if (this.goal.disabled) {
      this.scaleX = 1;
      this.position.x += this.speed * delta;
    } else if (this.position.x <= this.goal.right && this.right >= this.goal.x) {
      reset();
    } else if (this.position.x <= this.goal.x || !this.position.x) {
      this.scaleX = 1;
      this.position.x += this.speed * delta;
    } else if (this.right >= this.goal.right) {
      this.scaleX = -1;
      this.position.x -= this.speed * delta;
    } else {
      reset();
    }

    // update animation
    this.frameTimer += delta;
    if (this.frameTimer > this.frameInterval) {
      this.currentFrame = (this.currentFrame + 1) % this.totalFrames;
      this.frameTimer = 0;
    }
  }

  draw() {
    if (isNaN(this.position.x + this.position.y)) return;

    ctx.save();
    ctx.translate(this.position.x, this.position.y);
    ctx.scale(this.scaleX, 1); // flip horizontally if scaleX = -1

    ctx.drawImage(
      this.image,
      this.currentFrame * this.frameWidth, 0,
      this.frameWidth, this.frameHeight,
      -this.size / 2, -this.size / 2, // center the image
      this.size, this.size
    );

    ctx.restore();
  }
}