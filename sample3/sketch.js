let charX = 200;
let charY = 300;
let saved = false; 

function setup() {
  createCanvas(400, 600);
}

function draw() {
  background(250, 240, 245);

  if (keyIsDown(LEFT_ARROW)) { charX = charX - 3; }
  if (keyIsDown(RIGHT_ARROW)) { charX = charX + 3; }
  if (keyIsDown(UP_ARROW)) { charY = charY - 3; }
  if (keyIsDown(DOWN_ARROW)) { charY = charY + 3; }


  if (keyIsPressed) {
    if ((key === 's' || key === 'S') && saved === false) {
      saveGif('20241538_강민서', 6);
      saved = true; 
    }
  }

  let cx = charX - 200;
  let cy = charY - 300;

  fill(80, 50, 30);
  noStroke();
  rect(125 + cx, 200 + cy, 150, 500, 50); 

  fill(255, 180, 200); 
  rect(100 + cx, 420 + cy, 200, 200, 50, 50, 0, 0); 

  fill(255, 225, 200); 
  stroke(200, 170, 150); 
  strokeWeight(1);
  rect(175 + cx, 380 + cy, 50, 60); 

  fill(255, 225, 200);
  noStroke();
  ellipse(200 + cx, 300 + cy, 150, 160); 

  fill(255); 
  ellipse(170 + cx, 295 + cy, 30, 20); 
  ellipse(230 + cx, 295 + cy, 30, 20); 

  fill(50, 30, 10); 
  if (mouseIsPressed) {
    ellipse(170 + cx, 295 + cy, 26, 26); 
    ellipse(230 + cx, 295 + cy, 26, 26); 
  } else {
    ellipse(170 + cx, 295 + cy, 18, 18); 
    ellipse(230 + cx, 295 + cy, 18, 18);
  }
  
  fill(255); 
  ellipse(174 + cx, 291 + cy, 8, 8);
  ellipse(234 + cx, 291 + cy, 8, 8);
  fill(255, 150);
  ellipse(166 + cx, 300 + cy, 4, 4);
  ellipse(226 + cx, 300 + cy, 4, 4);

  stroke(200, 150, 120);
  strokeWeight(2);
  line(200 + cx, 305 + cy, 200 + cx, 320 + cy);


  noStroke();
  fill(240, 100, 100);
  if (mouseIsPressed) {
    ellipse(200 + cx, 340 + cy, 20, 25); 
  } else {
    let ratio = mouseX /400;
    let mouthW = 15 + (ratio * 25);
    arc(200 + cx, 340 + cy, mouthW, 20, 0, PI); 
  }

  fill(80, 50, 30);
  ellipse(160 + cx, 245 + cy, 60, 50);
  ellipse(200 + cx, 240 + cy, 60, 50);
  ellipse(240 + cx, 245 + cy, 60, 50);
  ellipse(200 + cx, 230 + cy, 130, 60);

  if (mouseIsPressed) {
    fill(255, 50, 50, 200); 
  } else {
    fill(255, 150, 150, 100); 
  }
  noStroke();
  ellipse(160 + cx, 330 + cy, 30, 15);
  ellipse(240 + cx, 330 + cy, 30, 15);

  fill(230, 50, 80); 
  stroke(150, 30, 50);
  strokeWeight(1);
  ellipse(150 + cx, 220 + cy, 20, 20);
  triangle(150 + cx, 220 + cy, 120 + cx, 200 + cy, 125 + cx, 240 + cy); 
  triangle(150 + cx, 220 + cy, 180 + cx, 200 + cy, 175 + cx, 240 + cy); 
}