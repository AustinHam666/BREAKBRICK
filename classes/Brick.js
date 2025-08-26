export default class Brick extends Phaser.Physics.Arcade.StaticGroup {
  constructor(scene) {
    super(scene.physics.world, scene);
    this.scene = scene;
    this.scene.add.existing(this);
    this.createBricks();
  }

  createBricks() {
    for (let col = 0; col < 7; col++) {
      for (let row = 0; row < 4; row++) {
        let brickX = 120 + col * 90;
        let brickY = 70 + row * 40;
        let brick = this.create(brickX, brickY, "brick").setScale(3, 3);
        brick.refreshBody();
      }
    }
  }
}