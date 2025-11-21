let offsetX = 0;
let offsetY = 0;
let angle = 0;

function setup() {
  createCanvas(400, 400);
  noFill();
  strokeWeight(3);
}

function draw() {
  background(random(255), random(255), random(255));
  

  offsetX = 100 * cos(angle);
  offsetY = 100 * sin(angle);
  
  translate(width / 2 + offsetX, height / 2 + offsetY);
  
  let numCircles = 30;
  let maxRadius = 190;

  for (let i = 0; i < numCircles; i++) {
    let radius = map(i, 0, numCircles, 0, maxRadius);
    
    
    stroke(random(255), random(255), random(255));
    
    ellipse(0, 0, radius * 2);
  }
  
  angle += 0.02;
}
