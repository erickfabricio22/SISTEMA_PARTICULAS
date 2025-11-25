class Particula {
    constructor(_x, _y) {
        this.pos = createVector(_x, _y);

        this.vel = p5.Vector.random2D();
        this.vel.setMag(random(1.5, 4));

        this.tVida = int(random(60, 120));
        this.tVidaInicial = this.tVida;
        this.estaMuerta = false;

        this.diam = random(20, 60);

        this.color = color(
            random(230, 255, 50),
            random(90, 160, 60),
            random(0, 30, 40),
            random(150, 255, 100)
        );

        this.velAngulo = random(-0.3, 0.3);
    }

    update() {
        if (!this.estaMuerta) {
            this.pos.add(this.vel);
            this.vel.rotate(this.velAngulo);
            this.vel.mult(1);
            this.tVida--;
        }

        if (this.tVida <= 0) {
            this.estaMuerta = true;
        }
    }

    display() {
        noStroke();
        fill(this.color);

        let d = map(this.tVida, this.tVidaInicial, 0, this.diam, 3);

        circle(this.pos.x, this.pos.y, d);
    }
}



