class Particula {
    constructor(_x, _y) {
        this.pos = createVector(_x, _y);

        this.vel = p5.Vector.random2D();
        this.vel.setMag(random(0.5, 3));

        this.tVida = int(random(50, 150));
        this.estaMuerta = false;

        this.diam = random(10, 30);

        console.log("Estoy vivo");
    }

    update() {
        if (!this.estaMuerta) {
            this.pos.add(this.vel);
            this.vel.rotate(random(-0.1, 0.1));
            this.tVida -= 1;
        }

        if (this.tVida <= 0 && !this.estaMuerta) {
            console.log("c muere");
            this.estaMuerta = true;
        }
    }

    display() {
        fill(255);
        noStroke();
        circle(this.pos.x, this.pos.y, this.diam); }
}


