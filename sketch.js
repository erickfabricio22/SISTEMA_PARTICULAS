let sp = [];
let textura;
let colorlinea;


function setup() {
    angleMode(DEGREES);
    createCanvas(windowWidth, windowHeight);

    colorlinea = color(random(0, 150), random(0, 255), random(100, 255));

    textura = createGraphics(width, height);
    textura.noStroke();

    for (let x = 0; x < width; x += 4) {
        for (let y = 0; y < height; y += 4) {
            let n = noise(x * 0.01, y * 0.01);

          
            let c = lerpColor(
                color('#a1c81665'),
                color('#c2dde78f'),
                n
            );

            textura.fill(c);
            textura.rect(x, y, 4, 4);
        }
    }
}

function draw() {
    image(textura, 0, 0);

    if (sp.length > 1) {
        stroke(colorlinea);
        strokeWeight(1.5);
        noFill();

        for (let i = 0; i < sp.length - 1; i++) {
            line(
                sp[i].pos.x, sp[i].pos.y,
                sp[i + 1].pos.x, sp[i + 1].pos.y
            );
        }
    }

    for (let i = sp.length - 1; i >= 0; i--) {
        let p = sp[i];
        p.update();
        p.display();
        if (p.estaMuerta) sp.splice(i, 1);
    }

    sp.push(new Particula(mouseX, mouseY));
}

function mouseClicked() {
    for (let i = 0; i < 40; i++) {
        let p = new Particula(mouseX, mouseY);
        p.vel.setMag(random(3, 7)); 
        sp.push(p);
    }

    colorlinea = color(random(0, 150), random(0, 255), random(100, 255))
}


