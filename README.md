# The Sort-O-Matic 9000 🤖📦
> We do the heavy lifting for you.

An automated desktop sorting citadel that uses an AI computer vision edge model and a physical motorized carousel to categorize high-frequency, hard-to-sort LEGO technical parts.

## 🚀 The Mission
Manual sorting wastes over 43 hours every single semester for teachers and students. It causes extreme frustration, back pain, and massive time loss. We started this project after watching our teacher, Mr. Soner, constantly complaining while trying to organize massive, messy bins of parts by hand. 

The Sort-O-Matic 9000 completely eliminates human error and classroom disorganization. You drop a technical part (`gear`, `beam`, `pin`, or `connector`) onto the spectator tray, and the machine automatically indexes the correct storage bin and dumps the part.

---

## 🛠️ Hardware Architecture
- **Microcontroller:** Arduino UNO
- **Actuators:** 28BYJ-48 Stepper Motor (with ULN2003 Driver Board) & SG90 Micro Servo
- **Circuit Safety:** Dedicated external power rail with a shared common ground link to prevent voltage drops and kill electrical signal noise.
- **Enclosure:** Custom standalone structural chassis built from high-temperature hot glue, rigid cardboard, and a 3D-printed carousel hub.

---

## 🧠 Software & AI Edge Pipeline
1. **Capture:** High-definition webcam stream captured directly inside a web browser.
2. **Evaluate:** Google Teachable Machine Image Classification model running with a custom `p5.js` center-crop script to eliminate background carousel noise and room movement.
3. **Transmit:** High-speed, zero-latency communication using the native Chrome Web Serial API pipeline.
4. **Actuate:** Precise Arduino state-machine loops index the stepper motor 90 degrees and snap the servo trapdoor open.

---

## 📅 10-Day Engineering Logbook & Milestones

### 🏗️ Phase 1: Virtual Proof of Concept & Spatial Math
*   **Day 1:** Brainstormed sorting mechanisms. Selected a compact 4-quadrant rotational carousel design over a bulky conveyor belt system to reduce moving parts. Built a complete virtual circuit layout in Tinkercad.
    *   *Links:* [Tinkercad Circuits Blueprint 1](https://www.tinkercad.com/things/e9SLyfhRXhk-final-project-day-1/editel?returnTo=https%3A%2F%2Fwww.tinkercad.com%2Fdashboard&sharecode=vVXCB5pUFSK8Llm6inwPo-Ys3WWveg-MYHPPEnRfpbo) | [Tinkercad Circuits Blueprint 2](https://www.tinkercad.com/things/5EccwWy7BB7-final-projecy-day-1/editel?returnTo=https%3A%2F%2Fwww.tinkercad.com%2Fdashboard&sharecode=eix38yhBOT7hirZhAMlXpG-mbbO-ODorHqr-bq20yTM)
*   **Day 2:** Drafted the 3D carousel model in Tinkercad 3D Design. Wired physical motors to the Arduino and noticed the stepper lacked torque when powered directly from the microcontroller pins. Flagged for external power upgrades.
    *   *Links:* [Tinkercad Carousel 3D Model](https://www.tinkercad.com/things/ijUeQe3h7ak-carousel-1st-ver/edit?returnTo=https%3A%2F%2Fwww.tinkercad.com%2Fdashboard&sharecode=nyUVj0HKTBYYBLwIVL2YPhHgyc6pbGSBrvgzV2wnpT0) | [Tinkercad Component Design](https://www.tinkercad.com/things/91AWW7Xpuda-shiny-bombul/edit?returnTo=https%3A%2F%2Fwww.tinkercad.com%2Fdashboard&sharecode=WQADvK8Vi7rLtStjLVkIDFQukBl7sCKjbdkpJacadDM)
*   **Day 3:** Scaled down our initial 6-section layout to 4 quadrants to maximize machine accuracy. Calculated that moving exactly 128 steps represents a perfect 90-degree quarter turn ($512 \text{ total steps} / 4$). Built a physical paper prototype to verify size constraints.
*   **Day 4:** Mounted the paper carousel prototype onto the motor assembly. Conducted manual alignment and confirmed the drop mechanism cleared boundaries without scraping the walls.

### 🧠 Phase 2: AI Training & Rapid Fabrication
*   **Day 5:** Set up Google Teachable Machine with five classes: `gears`, `beams`, `connectors`, `pins`, and `blank`. Encountered data contamination issues when fingers appeared in the frames; deleted samples and re-recorded using clean placements.
*   **Day 6:** Finalized structural tolerances of the carousel hub using paper prototype data. Exported the STL files and 3D printed the final rigid plastic carousel base component at school.
*   **Day 7:** Built the physical carousel partitions and main support frame using rigid corrugated cardboard. Secured the heavy stepper motor permanently into the base using hot glue, keeping the axle perfectly level.

### 🔌 Phase 3: Software Links & Full System Integration
*   **Day 8:** Set up the workspace in the p5.js web editor. Discovered that shadows inside the final box changed how parts looked, causing AI classification errors. Solved this by completely re-recording and re-training the model directly inside the final cardboard box layout.
    *   *Link:* [Active Web App Deployment](https://editor.p5js.org/p5/full/uxiTtVAg4DH)
*   **Day 9:** Implemented the Chrome Web Serial API in p5.js with an on-screen connection button. Coded lowercase string token passing (`'1'`, `'2'`, etc.). Added a genius diagnostic servo jiggle routine into the Arduino loop to instantly separate hardware bugs from serial bugs.
*   **Day 10:** Assembled the entire system for full end-to-end integration testing. Tuned our image data thresholds and optimized the Arduino serial buffer routines to eliminate intermittent data lag.

---

## 🛠️ Project Deployment Links
*   **Live Web Client Interface:** [GitHub Pages Web Client](https://snalans-source.github.io/AI-Lego-Sorter/)
*   **Interactive Design Engine:** [p5.js Web Editor Workspace](https://editor.p5js.org/p5/full/uxiTtVAg4DH)
*   **Source Repository Code:** [GitHub Master Repo](https://github.com/snalans-source/AI-Lego-Sorter)
