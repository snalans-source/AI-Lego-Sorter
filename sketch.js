// --- CONFIGURATION RE-ACTIVATED ---
const useCamera = true; 
// ----------------------------------

const teachableMachineLink = "https://teachablemachine.withgoogle.com/models/NuTfF6vOt/"; 

let model, webcam, maxPredictions;
let port;
let connectButton;
let currentClassification = "Waking up AI Brain...";
let lastSentTime = 0; 
const delayBetweenSorts = 10000; 

// Slider elements for digital lens alignment
let xSlider, ySlider;
let cropW = 91; 
let cropH = 110;

function setup() {
  // Height expanded to 460 to make room for calibration dashboard
  createCanvas(450, 460); 
  
  connectButton = createButton('Connect to Arduino via USB');
  connectButton.position(10, 10);
  connectButton.mousePressed(connectSerial);
  
  // Create calibration sliders (Min, Max, Default Value)
  // Webcam is 220px wide/tall, so we limit sliders to that boundary
  xSlider = createSlider(0, 220 - cropW, (220 - cropW) / 2);
  xSlider.position(140, 385);
  
  ySlider = createSlider(0, 220 - cropH, (220 - cropH) / 2);
  ySlider.position(140, 415);
  
  if (useCamera) {
    initTeachableMachine();
  }
}

function draw() {
  background(240);
  fill(0);
  noStroke();
  
  // Clean Control Interface Typography
  textSize(15);
  text("AI Sorting Interface Status: Active", 20, 55);
  
  textSize(20);
  fill(0, 102, 153); 
  text("Detected Target: " + currentClassification, 20, 90);
  
  let videoX = (width - 220) / 2;
  let videoY = 120;
  
  // Draw the live webcam frame inside our p5 canvas dynamically if active
  if (webcam && webcam.canvas) {
    drawingContext.drawImage(webcam.canvas, videoX, videoY, 220, 220);
    
    // --- SLIDER INTERACTION MATH ---
    // Read directly from sliders instead of forcing an absolute center crop
    let offsetX = xSlider.value();
    let offsetY = ySlider.value();
    
    let boxX = videoX + offsetX;
    let boxY = videoY + offsetY;
    
    // Draw High-visibility bright red target box
    noFill();
    stroke(255, 0, 0); 
    strokeWeight(3);
    rect(boxX, boxY, cropW, cropH);
    
    // Clean target label
    noStroke();
    fill(255, 0, 0);
    textSize(11);
    textAlign(CENTER);
    text("AI ACTIVE EDGE TARGET AREA", width / 2, boxY - 6);
    textAlign(LEFT); 
  }
  
  // --- DRAW CALIBRATION UI CONTROL PANEL ---
  fill(40);
  noStroke();
  rect(10, 360, width - 20, 90, 5);
  
  fill(255);
  textSize(12);
  text("LENS ALIGNMENT DASHBOARD", 20, 375);
  text("Horizontal Focus (X):", 20, 400);
  text("Vertical Focus (Y):", 20, 430);
}

async function initTeachableMachine() {
  const modelURL = teachableMachineLink + "model.json";
  const metadataURL = teachableMachineLink + "metadata.json";
  model = await tmImage.load(modelURL, metadataURL);
  
  webcam = new tmImage.Webcam(220, 220, true); 
  await webcam.setup(); 
  await webcam.play();
  
  webcam.canvas.style.display = "none"; 
  window.requestAnimationFrame(loopTM);
}

async function loopTM() {
  if (!useCamera) return;
  webcam.update(); 
  await predict();
  window.requestAnimationFrame(loopTM);
}

async function predict() {
  if (!webcam || !webcam.canvas) return;
  
  let cropCanvas = document.createElement('canvas');
  cropCanvas.width = cropW;
  cropCanvas.height = cropH;
  let ctx = cropCanvas.getContext('2d');
  
  // Pushes the exact slider calibration values directly to the background AI processing framework
  let sourceX = xSlider.value();
  let sourceY = ySlider.value();
  
  ctx.drawImage(
    webcam.canvas, 
    sourceX, sourceY, cropW, cropH,  
    0, 0, cropW, cropH               
  );
  
  const prediction = await model.predict(cropCanvas);
  
  let highestScore = 0;
  let highestClass = "none";
  
  for (let i = 0; i < prediction.length; i++) {
    if (prediction[i].probability > highestScore) {
      highestScore = prediction[i].probability;
      highestClass = prediction[i].className;
    }
  }
  
  if (highestScore > 0.65) {
    currentClassification = highestClass;
    
    let currentTime = millis();
    if (currentTime - lastSentTime > delayBetweenSorts) {
      if (currentClassification === "gears")      { sendToArduino('1'); lastSentTime = currentTime; }
      if (currentClassification === "beams")      { sendToArduino('2'); lastSentTime = currentTime; }
      if (currentClassification === "connectors") { sendToArduino('3'); lastSentTime = currentTime; }
      if (currentClassification === "pins")       { sendToArduino('4'); lastSentTime = currentTime; }
      if (currentClassification === "blank")      { sendToArduino('0'); } 
    }
  }
}

async function connectSerial() {
  if (!port) {
    port = await navigator.serial.requestPort();
  }
  if (port && !port.readable) {
    await port.open({ baudRate: 9600 });
    connectButton.html('Connected Successfully!');
  } else {
    connectButton.html('Already Connected!');
  }
}

async function sendToArduino(charToSend) {
  if (port && port.writable) {
    const writer = port.writable.getWriter();
    const data = new TextEncoder().encode(charToSend);
    await writer.write(data);
    writer.releaseLock();
  }
}

function keyPressed() {
  if (key === '1') { console.log("Manual Override: '1' (gears)"); sendToArduino('1'); }
  if (key === '2') { console.log("Manual Override: '2' (beams)"); sendToArduino('2'); }
  if (key === '3') { console.log("Manual Override: '3' (connectors)"); sendToArduino('3'); }
  if (key === '4') { console.log("Manual Override: '4' (pins)"); sendToArduino('4'); }
  if (key === '0') { console.log("Manual Override: '0' (blank)"); sendToArduino('0'); }
}