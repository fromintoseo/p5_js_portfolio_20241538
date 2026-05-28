function setup() {
  createCanvas(600, 400);
  noLoop();
}

function draw() {
  background(255, 250, 230); 

  noStroke();
  
  fill(135, 206, 235, 100); 
  triangle(0, 400, 300, 100, 600, 400);

  fill(255, 220, 50); 
  ellipse(300, 220, 200, 180); 

  fill(255, 220, 50);
  triangle(230, 160, 270, 160, 200, 50); 
  triangle(370, 160, 330, 160, 400, 50); 
  
  fill(30);
  ellipse(200, 50, 30, 30); 
  ellipse(400, 50, 30, 30); 

  fill(255, 100, 100); 
  ellipse(235, 250, 60, 60);
  ellipse(365, 250, 60, 60);

  fill(0);
  ellipse(275, 200, 20, 20);
  ellipse(325, 200, 20, 20);
}