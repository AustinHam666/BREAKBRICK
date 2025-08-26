export default class Paddle extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, cursors) {
    super(scene, x, y, "paddle");

    this.scene = scene;
    this.cursors = cursors;

    this.setScale(3);

    this.scene.add.existing(this);
    this.scene.physics.world.enable(this);

    this.setImmovable(true);
  }

  create() {
    this.paddle = this.physics.add.image(400, 550, "paddle");
    this.paddle.setCollideWorldBounds(true);
    this.paddle.body.immovable = true;
    this.paddle.body.allowGravity = false;
  }

  update() {
    if (this.cursors.left.isDown) {
      this.x -= 5;
      if (this.x < this.displayWidth / 2) this.x = this.displayWidth / 2;
    } else if (this.cursors.right.isDown) {
      this.x += 5;
      if (this.x > 800 - this.displayWidth / 2) this.x = 800 - this.displayWidth / 2;
    }
  }
}