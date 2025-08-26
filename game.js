import Paddle from "../classes/Paddle.js";
import Ball from "../classes/Ball.js";
import Brick from "../classes/Brick.js";

export default class game extends Phaser.Scene {
  constructor() {
    super("game");
  }

  preload() {
    this.load.image("fondo", "public/assets/space3.png");
    this.load.image("brick", "public/assets/brick.png");
    this.load.image("ball", "public/assets/ball.png");
    this.load.image("paddle", "public/assets/paddle.png");
  }

  create() {
    this.add.image(400, 300, "fondo");

    this.cursors = this.input.keyboard.createCursorKeys();

  
    this.paddle = new Paddle(this, 240, 550, this.cursors);
    this.ball = new Ball(this, 400, 500);
    this.bricks = new Brick(this);

    // Colisiones
   this.physics.add.collider(this.ball, this.paddle);
    this.physics.add.collider(this.ball, this.bricks, (ball, brick) => {
      brick.destroy();
  });
  }

  update() {
    this.paddle.update();
  }
}