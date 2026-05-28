function setup() {
  createCanvas(600, 400);
  colorMode(RGB, 255);
}

function draw() {
  background(255, 250, 230);

  let t = frameCount * 0.06;

  let wave = sin(t) * 15;

  noStroke();

  fill(135, 206, 235, 100);
  triangle(0, 400, 300 + wave, 100, 600, 400);

  // 노란 얼굴 색상 변화
  let c1 = color(255, 220, 50);
  let c2 = color(255, 180, 90);
  let mixValue = (sin(t) + 1) / 2;
  let faceColor = lerpColor(c1, c2, mixValue);

  // 얼굴 크기 변화
  let faceSize = 1 + sin(t) * 0.05;

  push();
  translate(300, 220);
  scale(faceSize);
  fill(faceColor);
  ellipse(0, 0, 200, 180);
  pop();

  // 귀가 위아래로 살짝 움직임
  let earMove = cos(t) * 8;

  fill(faceColor);
  triangle(230, 160 + earMove, 270, 160 + earMove, 200, 50 + earMove);
  triangle(370, 160 + earMove, 330, 160 + earMove, 400, 50 + earMove);

  fill(30);
  ellipse(200, 50 + earMove, 30, 30);
  ellipse(400, 50 + earMove, 30, 30);

  // 볼 크기 변화
  let cheekSize = 60 + sin(t * 2) * 8;

  fill(255, 100, 100, 180);
  ellipse(235, 250, cheekSize, cheekSize);
  ellipse(365, 250, cheekSize, cheekSize);

  // 눈이 살짝 움직임
  let eyeMove = sin(t) * 3;

  fill(0);
  ellipse(275 + eyeMove, 200, 20, 20);
  ellipse(325 + eyeMove, 200, 20, 20);
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('20241538_강민서_과제4', 5);
  }
}