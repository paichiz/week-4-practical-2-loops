function setup(){
    createCanvas(600, 600)
}

function draw(){
    background(255)
    strokeWeight(3)

    let x = 10;
    while(x <= 600){
        line(600, 0, 1, x);
        x += 10;
    }
    let x2 = 10;
    while(x2 <= 600){
        stroke(255, 0, 255)
        line(600, 600, 1, x2);
        x2 += 10;
    }
    let x3 = 10;
    while(x3 <= 600){
        stroke(25, 200, 255)
        line(300, 300, 600, x3);
        x3 += 10;
    }
}