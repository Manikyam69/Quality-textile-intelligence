# TextileIQ — Fabric Defect Detection Dashboard

A purely client-side, zero-dependency Computer Vision interface for real-time fabric defect detection and quality assessment.

## 🌟 Overview
TextileIQ is a highly responsive, polished dashboard prototype that simulates an industrial fabric inspection pipeline. 
Designed with a dark-themed, glassmorphic UI, it processes fabric images entirely within the browser using custom JavaScript maths and the native HTML5 Canvas API—**no backend, python or heavy ML libraries required.**

## ✨ Key Features
* **Zero Dependencies**: Built with Vanilla HTML5, CSS3, and JavaScript (ES6+).
* **Browser-Native Computer Vision**: Implements low-level image processing algorithms directly using Typed Arrays (`Float32Array` etc.):
  * Luminance-weighted Grayscale conversion
  * 2D Gaussian Blur Convolution
  * Canny Edge Detection with Non-Maximum Suppression (NMS)
  * Anomaly Mask Generation (Combining variance & brightness deviation)
  * Breadth-First Search (BFS) Flood-fill for defect segmentation
* **Procedural Fabric Generation**: Uses native Canvas drawing APIs to simulate diverse mock fabric weaves (Twill, Satin, Knit, Plain) and injects realistic defects (stains, holes, thread breaks).
* **Dynamic Analytics**: Dashboard updates quality scores, defect area percentages, bounding box visuals, and mock ResNet-50 class probabilities based on heuristic severity rules.

## 🛠️ Tech Stack
* **Structure**: HTML5 (`<canvas>`, `<input type="file">`, `FileReader API`)
* **Styling**: Vanilla CSS3 (CSS Grid, Flexbox, native variables, keyframe animations)
* **Logic Execution**: JavaScript (Raw DOM manipulation, Typed Arrays, Custom CV math)
* **Typography**: Google Fonts (Space Mono, Syne, DM Sans)

## 🚀 How to Run Locally
Because it has zero external dependencies, running this is incredibly simple:
1. Clone this repository to your local machine:
   ```bash
   git clone <your-repo-url>
   ```
2. Open the directory and simply double-click the `index.html` file to open it in your default web browser.
3. Click on the procedurally generated *Sample Fabrics* to see the CV engine run in real-time, or upload your own image.

## 🔜 Potential Future Upgrades
* **Performance Enhancements**: Moving the heavy array iterations into Web Workers so it can process high-res camera feeds without locking the main browser thread.
* **True ML Integartion**: Using `tensorflow.js` or `onnxruntime-web` to load an actual trained **YOLOv8** model, replacing the current mathematical heuristic classification phase.
# Quality-textile-intelligence
