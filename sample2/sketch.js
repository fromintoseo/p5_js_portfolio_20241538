function setup() {
  createCanvas(400, 600);
  noLoop();
}

function draw() {
  background(250, 240, 245);

  fill(80, 50, 30);
  noStroke();
  // 수정: y좌표를 위로(200), 대칭(x:125, w:150)으로 수정
  rect(125, 200, 150, 500, 50); 

  fill(255, 180, 200); 
  rect(100, 420, 200, 200, 50, 50, 0, 0); 

  fill(255, 225, 200); 
  stroke(200, 170, 150); 
  strokeWeight(1);
  rect(175, 380, 50, 60);

  fill(255, 225, 200);
  noStroke();
  ellipse(200, 300, 150, 160);

  fill(255); 
  ellipse(170, 295, 30, 20); 
  ellipse(230, 295, 30, 20); 

  fill(50, 30, 10); 
  ellipse(170, 295, 18, 18);
  ellipse(230, 295, 18, 18);
  
  fill(255); 
  ellipse(174, 291, 8, 8);
  ellipse(234, 291, 8, 8);
  fill(255, 150);
  ellipse(166, 300, 4, 4);
  ellipse(226, 300, 4, 4);

  stroke(200, 150, 120);
  strokeWeight(2);
  line(200, 305, 200, 320);

  noStroke();
  fill(240, 100, 100);
  arc(200, 340, 25, 20, 0, PI); 

  fill(80, 50, 30);
  ellipse(160, 245, 60, 50);
  ellipse(200, 240, 60, 50);
  ellipse(240, 245, 60, 50);
  ellipse(200, 230, 130, 60);

  fill(255, 150, 150, 100); 
  noStroke();
  ellipse(160, 330, 30, 15);
  ellipse(240, 330, 30, 15);

  fill(230, 50, 80); 
  stroke(150, 30, 50);
  strokeWeight(1);
  ellipse(150, 220, 20, 20);
  triangle(150, 220, 120, 200, 125, 240); 
  triangle(150, 220, 180, 200, 175, 240); 
}