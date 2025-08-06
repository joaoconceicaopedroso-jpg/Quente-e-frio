let x;
let y;

function setup() {
  createCanvas(400, 400);
  x = random(400);
  x = int(x);
  y = random(400);
  y = int(y);
}

function draw() {
  background(220);
  x = x + random(-5, 5);
  y = y + random(-5, 5);
  x = constrain(x, 0, 400);
  y = constrain(y, 0, 400);
  let distancia;
  distancia = dist(mouseX, mouseY, x, y);
  fill('rgb(110,233,15)');
  circle(mouseX,mouseY,distancia);
  circle(x, y, 10); // alvo
  
  if(distancia < 10){
    fill('rgb(20,248,229)');
    text('Te Achei!!', 200, 200);
    noLoop();
  }
}