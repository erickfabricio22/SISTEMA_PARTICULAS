let sp = [];


function setup(){   
    angleMode(DEGREES);
	createCanvas(windowWidth, windowHeight);

}


function draw(){
    background(120,10);

    for (const [index, particula] of sp.entries()) {
        particula.update();
        particula.display();
        if(particula.estaMuerta){   
            sp.splice(  index, 1    );
        
    }
    }

    let np = new Particula(mouseX, mouseY);
    sp.push(np);




}

function mouseClicked(){        
    let np = new Particula(mouseX, mouseY);
    sp.push(np);
    console.log('n particulas   ' + sp.length   );
    
}



