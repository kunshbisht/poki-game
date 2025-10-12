import type { GameObject } from "./GameObject";
import type { Player } from "./Player";

export class Collectable implements GameObject {
	position: { x: number; y: number };
	width = 50;
	height = 50;
	image = new Image();
	disabled = false;
	onCollect = () => {}

	constructor(x: number, y: number, onCollect = () => {}) {
		this.position = { x, y };
		this.image.src = "/collectable.png";
		this.onCollect = onCollect;
	}

	get left() { return this.position.x; }
	get right() { return this.position.x + this.width; }
	get top() { return this.position.y; }
	get bottom() { return this.position.y + this.height; }

	update(player: Player, objects: GameObject[]) {
		if (this.disabled) return;

		const collide =
			player.position.x < this.right &&
			player.position.x + player.width > this.left &&
			player.position.y < this.bottom &&
			player.position.y + player.height > this.top;

		if (collide) {
			new Audio("/sounds/coin.mp3").play();
			this.onCollect()
			this.disabled = true;
			player.collectablesCount++;
			if (player.collectablesCount === objects.filter(obj => obj instanceof Collectable).length) {
				player.goal.disabled = false;
			}
		}
	}

	draw(ctx: CanvasRenderingContext2D) {
		if (!this.disabled)
			ctx.drawImage(this.image, this.position.x, this.position.y, this.width, this.height);
	}
}
