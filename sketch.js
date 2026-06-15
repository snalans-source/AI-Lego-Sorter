const teachableMachineLink = "https://teachablemachine.withgoogle.com/models/44Sa4RVGAC/"; 

let model, webcam, maxPredictions;
let port;
let connectButton;
let currentClassification = "Waking up AI Brain...";
let lastSentTime = 0; 
const delayBetweenSorts = 3000; // 3 seconds lock out so it doesn't spam commands

function setup() {
  // We keep the p5 canvas small just for our text and buttons
  createCanvas(400, 180); 
  
  connectButton = createButton('Connect to Arduino via USB');
  connectButton.position(10, 10);
  connectButton.mousePressed(connectSerial);
  
  initTeachableMachine();
}

function draw() {
  background(240);
  fill(0);
  
  // Status layout texts
  textSize(16);
  text("AI Sorting Interface Status: Active", 20, 60);
  
  textSize(22);
  fill(0, 102, 153); // Deep blue for clear visibility
  text("Detected Target: " + currentClassification, 20, 120);
}

async function initTeachableMachine() {
  const modelURL = teachableMachineLink + "model.json";
  const metadataURL = teachableMachineLink + "metadata.json";
  model = await tmImage.load(modelURL, metadataURL);
  
  // Create the webcam stream wrapper
  webcam = new tmImage.Webcam(220, 220, true); 
  await webcam.setup(); 
  await webcam.play();
  
  // NEW: This injects the webcam directly into the webpage safely outside p5!
  document.body.appendChild(webcam.canvas);
  
  window.requestAnimationFrame(loopTM);
}

async function loopTM() {
  webcam.update(); 
  await predict();
  window.requestAnimationFrame(loopTM);
}

async function predict() {
  if (!webcam || !webcam.canvas) return;
  
  const prediction = await model.predict(webcam.canvas);
  
  let highestScore = 0;
  let highestClass = "none";
  
  for (let i = 0; i < prediction.length; i++) {
    if (prediction[i].probability > highestScore) {
      highestScore = prediction[i].probability;
      highestClass = prediction[i].className;
    }
  }
  
  // Trigger if the AI is confident
  if (highestScore > 0.65) {
    currentClassification = highestClass;
    
    let currentTime = millis();
    if (currentTime - lastSentTime > delayBetweenSorts) {
      
      // NOW MATCHING YOUR LOWERCASE MODEL EXACTLY:
      if (currentClassification === "gears")      { sendToArduino('1'); lastSentTime = currentTime; }
      if (currentClassification === "beams")      { sendToArduino('2'); lastSentTime = currentTime; }
      if (currentClassification === "connectors") { sendToArduino('3'); lastSentTime = currentTime; }
      if (currentClassification === "pins")       { sendToArduino('4'); lastSentTime = currentTime; }
      
      if (currentClassification === "blank")      { sendToArduino('0'); } 
    }
  }
}

async function connectSerial() {
  // If a port object doesn't exist yet, ask the user to pick one
  if (!port) {
    port = await navigator.serial.requestPort();
  }
  
  // Only attempt to open the port if the browser marks its state as closed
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