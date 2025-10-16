function setup(){
    createCanvas(400, 400)
}

function draw(){
    background(255)
    let y = height / 2;
    let x = 0;
    let x2 = 0;

    while (x <= 400){
        fill(255)
        circle(x, height/2, 20);
        x += 20;
    }
    
      while (x2 <= mouseX){
        fill(0, 0, 255)
        circle(x2, height/2, 20);
        x += 20;
    }
}