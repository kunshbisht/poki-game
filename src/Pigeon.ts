import { ctx, reset } from "./main";

export class Pigeon {
  position: { x: number; y: number };
  speed = 5;
  goal: { x: number; y: number };
  image: HTMLImageElement;

  constructor(goal: { x: number; y: number }, x = 0, y = -200) {
    this.position = { x, y };
    this.goal = goal;
    this.image = new Image();
    this.image.src = "/pigeon2.png";
  }

  draw() {
    if (this.position.x <= this.goal.x || !this.position.x) {
      this.position.x += this.speed;
    } else {
      reset();
    }

    ctx.drawImage(this.image, this.position.x - 50, this.position.y - 50, 100, 100);
  }
}