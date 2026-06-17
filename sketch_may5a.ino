#include <Servo.h>

// --- YOUR WORKING PHYSICAL PIN MAPPING ---
const int servoPin = 3;  // Servo signal wire
const int in1      = 7;  // Driver Input 1
const int in2      = 6;  // Driver Input 2
const int in3      = 5;  // Driver Input 3
const int in4      = 4;  // Driver Input 4

Servo myServo;

const int motorSpeedDelay = 4; // 4ms per step
const int stepsPerSpace = 128; // Exactly 90 degrees per turn

int currentPosition = 0; // Starts at Section 1 (Position 0)

void setup() {
  Serial.begin(9600); 
  
  pinMode(in1, OUTPUT);
  pinMode(in2, OUTPUT);
  pinMode(in3, OUTPUT);
  pinMode(in4, OUTPUT);
  
  myServo.attach(servoPin);
  myServo.write(0); // Trapdoor closed
  stopMotor();
}

void loop() {
  if (Serial.available() > 0) {
    char incomingChar = Serial.read();
    
    int targetPosition = -1;

    // UPDATED ORDER MAPPING:
    if (incomingChar == '1') targetPosition = 0; // Gears
    if (incomingChar == '2') targetPosition = 1; // Beams
    if (incomingChar == '3') targetPosition = 2; // Connectors
    if (incomingChar == '4') targetPosition = 3; // Pins
    // If incomingChar is '0' (Blank), targetPosition stays -1 (DO NOTHING)
    
    if (targetPosition != -1) {
      rotateCarousel(targetPosition);
      triggerTrapdoor();
    }
  }
}

void rotateCarousel(int target) {
  int positionDifference = target - currentPosition;
  
  if (positionDifference > 2) positionDifference -= 4;
  if (positionDifference < -2) positionDifference += 4;
  
  if (positionDifference > 0) {
    int totalSteps = positionDifference * stepsPerSpace;
    for (int i = 0; i < totalSteps; i++) {
      stepClockwise();
    }
  } 
  else if (positionDifference < 0) {
    int totalSteps = abs(positionDifference) * stepsPerSpace; 
    for (int i = 0; i < totalSteps; i++) {
      stepCounterClockwise();
    }
  }
  
  stopMotor(); 
  currentPosition = target; 
  delay(500); 
}

void triggerTrapdoor() {
  myServo.write(90); // Open trapdoor
  delay(1000);       // Wait 1 second
  myServo.write(0);  // Close trapdoor
  delay(500);        
}

void stepClockwise() {
  digitalWrite(in1, HIGH); digitalWrite(in2, LOW);  digitalWrite(in3, LOW);  digitalWrite(in4, LOW);  delay(motorSpeedDelay);
  digitalWrite(in1, LOW);  digitalWrite(in2, HIGH); digitalWrite(in3, LOW);  digitalWrite(in4, LOW);  delay(motorSpeedDelay);
  digitalWrite(in1, LOW);  digitalWrite(in2, LOW);  digitalWrite(in3, HIGH); digitalWrite(in4, LOW);  delay(motorSpeedDelay);
  digitalWrite(in1, LOW);  digitalWrite(in2, LOW);  digitalWrite(in3, LOW);  digitalWrite(in4, HIGH); delay(motorSpeedDelay);
}

void stepCounterClockwise() {
  digitalWrite(in1, LOW);  digitalWrite(in2, LOW);  digitalWrite(in3, LOW);  digitalWrite(in4, HIGH); delay(motorSpeedDelay);
  digitalWrite(in1, LOW);  digitalWrite(in2, LOW);  digitalWrite(in3, HIGH); digitalWrite(in4, LOW);  delay(motorSpeedDelay);
  digitalWrite(in1, LOW);  digitalWrite(in2, HIGH); digitalWrite(in3, LOW);  digitalWrite(in4, LOW);  delay(motorSpeedDelay);
  digitalWrite(in1, HIGH); digitalWrite(in2, LOW);  digitalWrite(in3, LOW);  digitalWrite(in4, LOW);  delay(motorSpeedDelay);
}

void stopMotor() {
  digitalWrite(in1, LOW); digitalWrite(in2, LOW); digitalWrite(in3, LOW); digitalWrite(in4, LOW);
}