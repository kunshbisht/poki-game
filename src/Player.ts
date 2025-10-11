import { Collectable } from "./Collectable";
import type { GameObject } from "./GameObject";
import type { Goal } from "./Goal";
import { reset, win } from "./main";

export class Player {
  position = { x: 0, y: 0 };
  velocity = { x: 0, y: 0 };
  width = 62.5;
  height = 100;
  onGround = false;
  goal: Goal;
  image: HTMLImageElement;
  frameTimer = 0;
  currentFrame = 0;
  scaleX = 1;
  collectablesCount = 0;

  constructor(goal: Goal) {
    this.goal = goal;
    this.image = new Image();
    this.image.src = "/player.png";
  }

  get bottom() { return this.position.y + this.height; }
  set bottom(v: number) { this.position.y = v - this.height; }

  get right() { return this.position.x + this.width; }
  set right(v: number) { this.position.x = v - this.width; }

  update(objects: GameObject[]) {
    this.velocity.y += 1;
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;
    this.onGround = false;

    // Let other objects handle their own interactions
    for (const obj of objects) {
      obj.update?.(this, objects);
    }

    if (!objects.filter(obj => obj instanceof Collectable).length) this.goal.disabled = false;

    if (this.bottom >= 500) reset();
    if (
      this.right >= this.goal.x && 
      this.bottom >= this.goal.y && 
      this.position.x <= this.goal.right && 
      this.position.y <= this.goal.bottom && 
      !this.goal.disabled
    ) win();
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