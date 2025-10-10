import { ctx, reset } from "./main";

export class Pigeon {
  position: { x: number; y: number };
  speed = 5;
  goal: { x: number; y: number };
  image: HTMLImageElement;

  frameWidth = 16;
  frameHeight = 16;
  currentFrame = 0;
  frameTimer = 0;
  totalFrames = 2;
  frameInterval = 0.5;

  constructor(goal: { x: number; y: number }, x = 0, y = -200) {
    this.position = { x, y };
    this.goal = goal;
    this.image = new Image();
    this.image.src = "/pigeon.png";
  }

  update(delta: number) {
    // move pigeon
    if (this.position.x <= this.goal.x || !this.position.x) {
      this.position.x += this.speed;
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
    ctx.imageSmoothingEnabled = false; // optional for pixel art
    ctx.drawImage(
      this.image,
      this.currentFrame * this.frameWidth, 0,  // source x, y in sheet
      this.frameWidth, this.frameHeight,      // frame width/height
      this.position.x - 50, this.position.y - 50, // draw position
      100, 100                                 // draw size
    );
  }
}