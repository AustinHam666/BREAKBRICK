export default class BreakBrickScene extends Phaser.Scene {
  constructor() {
    super("break-brick");
  }

  preload() {
    this.load.image("paddle", "public/assets/paddle.png");
    this.load.image("ball", "public/assets/ball.png");
    this.load.image("brick", "public/assets/brick.png");
    this.load.image("background", "public/assets/space3.png");
  }

  create() {
    // Fondo
    this.background = this.add.image(400, 300, "background");

    // Pala
    this.paddle = this.physics.add.image(400, 550, "paddle");
    this.paddle.setCollideWorldBounds(true);
    this.paddle.body.immovable = true;
    this.paddle.body.allowGravity = false;

    // Pelota
    this.ball = this.physics.add.image(400, 530, "ball");
    this.ball.setCollideWorldBounds(true);
    this.ball.setBounce(1);
    this.ball.setVelocity(150, -150);
    
    // Ladrillos
    this.bricks = this.physics.add.staticGroup();
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 7; col++) {
        const x = 100 + col * 90;
        const y = 100 + row * 40;
        this.bricks.create(x, y, "brick");
      }
    }

    this.ball.setScale(1.5);
    this.paddle.setScale(3);
    
    // Colisiones
    this.physics.add.collider(this.ball, this.paddle, this.hitPaddle, null, this);
    this.physics.add.collider(this.ball, this.bricks, this.hitBrick, null, this);

    // Mouse mueve la pala
    //this.input.on("pointermove", (pointer) => {
    //  this.paddle.x = Phaser.Math.Clamp(pointer.x, 50, 750);
    //});

    // Reiniciar si la pelota se cae
    this.ball.body.onWorldBounds = true;
    this.physics.world.on("worldbounds", (body, up, down) => {
      if (down) this.scene.restart();
    });

    // Agrega esta línea para capturar las teclas de flecha
    this.cursors = this.input.keyboard.createCursorKeys();
  }

  hitPaddle(ball, paddle) {
    const diff = ball.x - paddle.x;
    ball.setVelocityX(diff * 5);
  }

  hitBrick(ball, brick) {
    brick.destroy();
  }

  update() {
     if (this.cursors.left.isDown) {
    this.paddle.setVelocityX(-400);
  } else if (this.cursors.right.isDown) {
    this.paddle.setVelocityX(400);
  } else {
    this.paddle.setVelocityX(0);
  }
  }
}
