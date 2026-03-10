import pptxgen from "pptxgenjs";

export async function generatePptx() {
  const pres = new pptxgen();
  
  // Set layout
  pres.layout = "LAYOUT_16x9";
  
  // Define Master Slide for consistent dark theme
  pres.defineSlideMaster({
    title: "MASTER_DARK",
    background: { color: "050814" },
    objects: [
      { rect: { x: 0, y: 0, w: "100%", h: 0.1, fill: { color: "0ea5e9" } } }, // Top accent bar
      { text: { text: "HQ1 PLATFORM", options: { x: 0.5, y: 6.8, w: 3, h: 0.5, color: "38bdf8", fontSize: 10, fontFace: "Inter" } } },
      { text: { text: "v1.0.0-draft", options: { x: 9.5, y: 6.8, w: 3, h: 0.5, color: "64748b", fontSize: 10, align: "right", fontFace: "Inter" } } }
    ]
  });

  // Slide 1: Title
  const slide1 = pres.addSlide({ masterName: "MASTER_DARK" });
  slide1.addText("HQ1 PLATFORM", {
    x: 0, y: 2.5, w: "100%", h: 1,
    align: "center",
    fontSize: 54,
    color: "38bdf8",
    bold: true,
    fontFace: "Inter"
  });
  slide1.addText("High-Performance Compute System integrating AMD CPU, FPGA acceleration, and GPU support.", {
    x: 1, y: 3.8, w: 8, h: 1,
    align: "center",
    fontSize: 20,
    color: "e2e8f0",
    fontFace: "Inter"
  });
  slide1.addText("Requirements & Architecture Draft", {
    x: 0, y: 5.5, w: "100%", h: 0.5,
    align: "center",
    fontSize: 14,
    color: "0ea5e9",
    bold: true,
    fontFace: "Inter"
  });

  // Slide 2: Hardware Requirements
  const slide2 = pres.addSlide({ masterName: "MASTER_DARK" });
  slide2.addText("Hardware Requirements", { x: 0.5, y: 0.5, w: 9, h: 0.8, fontSize: 32, color: "ffffff", bold: true, fontFace: "Inter" });
  slide2.addText([
    { text: "Compute", options: { bold: true, color: "38bdf8", breakLine: true } },
    { text: "AMD 64-core CPU", options: { bullet: true } },
    { text: "UEFI-based boot", options: { bullet: true } },
    { text: "Linux (x.x)", options: { bullet: true } },
    { text: "4 HQ1 H/W modules", options: { bullet: true } },
    { text: "FPGA & GPU support", options: { bullet: true, breakLine: true } },
    { text: "PCIe Devices", options: { bold: true, color: "38bdf8", breakLine: true } },
    { text: "Support for 4 PCIe devices", options: { bullet: true, breakLine: true } },
    { text: "Storage", options: { bold: true, color: "38bdf8", breakLine: true } },
    { text: "SATA drive support", options: { bullet: true } }
  ], { x: 0.5, y: 1.5, w: 8, h: 4.5, fontSize: 18, color: "e2e8f0", fontFace: "Inter", lineSpacing: 32 });

  // Slide 3: System Software
  const slide3 = pres.addSlide({ masterName: "MASTER_DARK" });
  slide3.addText("System Software", { x: 0.5, y: 0.5, w: 9, h: 0.8, fontSize: 32, color: "ffffff", bold: true, fontFace: "Inter" });
  slide3.addText([
    { text: "Boot & Firmware", options: { bold: true, color: "10b981", breakLine: true } },
    { text: "Customizable UEFI image", options: { bullet: true } },
    { text: "FPGA bitfile and firmware management", options: { bullet: true } },
    { text: "CLI utility for configuration and control", options: { bullet: true, breakLine: true } },
    { text: "Drivers", options: { bold: true, color: "10b981", breakLine: true } },
    { text: "FPGA driver", options: { bullet: true } },
    { text: "GPU driver", options: { bullet: true } },
    { text: "Required PCIe device drivers", options: { bullet: true } }
  ], { x: 0.5, y: 1.5, w: 8, h: 4.5, fontSize: 18, color: "e2e8f0", fontFace: "Inter", lineSpacing: 32 });

  // Slide 4: Monitoring
  const slide4 = pres.addSlide({ masterName: "MASTER_DARK" });
  slide4.addText("Monitoring & Statistics", { x: 0.5, y: 0.5, w: 9, h: 0.8, fontSize: 32, color: "ffffff", bold: true, fontFace: "Inter" });
  slide4.addText("Provide system and FPGA monitoring with metrics such as:", { x: 0.5, y: 1.5, w: 9, h: 0.5, fontSize: 18, color: "e2e8f0", fontFace: "Inter" });
  slide4.addText([
    { text: "CPU and memory usage", options: { bullet: true } },
    { text: "FPGA status and utilization", options: { bullet: true } },
    { text: "System health metrics", options: { bullet: true, breakLine: true } },
    { text: "Support integration with Nagios plugins (or similar monitoring tools).", options: { color: "38bdf8", italic: true } }
  ], { x: 0.5, y: 2.2, w: 8, h: 3, fontSize: 18, color: "e2e8f0", fontFace: "Inter", lineSpacing: 32 });

  // Slide 5: Application Environment
  const slide5 = pres.addSlide({ masterName: "MASTER_DARK" });
  slide5.addText("Application Environment", { x: 0.5, y: 0.5, w: 9, h: 0.8, fontSize: 32, color: "ffffff", bold: true, fontFace: "Inter" });
  slide5.addText([
    { text: "Libraries (via pip)", options: { bold: true, color: "818cf8", breakLine: true } },
    { text: "QTACL", options: { bullet: true } },
    { text: "QSDK", options: { bullet: true } },
    { text: "QFold", options: { bullet: true } },
    { text: "Finance module", options: { bullet: true } },
    { text: "HQLib (runtime and pre-drivers)", options: { bullet: true, breakLine: true } },
    { text: "Containers & Demos", options: { bold: true, color: "818cf8", breakLine: true } },
    { text: "Provide Docker images via Docker Hub", options: { bullet: true } },
    { text: "Preconfigured runtime environments for applications", options: { bullet: true } },
    { text: "Example applications demonstrating platform usage (HTTP)", options: { bullet: true } },
    { text: "Source hosted on GitHub", options: { bullet: true } }
  ], { x: 0.5, y: 1.5, w: 8, h: 4.5, fontSize: 16, color: "e2e8f0", fontFace: "Inter", lineSpacing: 24 });

  // Slide 6: qsTACL Demo
  const slide6 = pres.addSlide({ masterName: "MASTER_DARK" });
  slide6.addText("qsTACL Demo Interface", { x: 0.5, y: 0.5, w: 9, h: 0.8, fontSize: 32, color: "ffffff", bold: true, fontFace: "Inter" });
  slide6.addText([
    { text: "Algorithm Selection", options: { bold: true, color: "38bdf8", breakLine: true } },
    { text: "Sparsity (Wanda, Structured Sparsity)", options: { bullet: true } },
    { text: "Quantization (RTN, GPTQ)", options: { bullet: true, breakLine: true } },
    { text: "Performance Evaluation", options: { bold: true, color: "38bdf8", breakLine: true } },
    { text: "Model selection (LLAMA-7B)", options: { bullet: true } },
    { text: "Metrics (Perplexity, MLLU)", options: { bullet: true } },
    { text: "Sparsity Levels (30%, 50%, 70%)", options: { bullet: true, breakLine: true } },
    { text: "Benchmark Results & Comparisons", options: { bold: true, color: "38bdf8", breakLine: true } },
    { text: "Real-time charting of SparseGPT vs Wanda vs qsTACL", options: { bullet: true } },
    { text: "Hardware Efficiency (Speedup, Latency, Throughput)", options: { bullet: true } }
  ], { x: 0.5, y: 1.5, w: 8, h: 4.5, fontSize: 16, color: "e2e8f0", fontFace: "Inter", lineSpacing: 24 });

  // Slide 7: Deliverables
  const slide7 = pres.addSlide({ masterName: "MASTER_DARK" });
  slide7.addText("Deliverables", { x: 0.5, y: 0.5, w: 9, h: 0.8, fontSize: 32, color: "ffffff", bold: true, fontFace: "Inter" });
  slide7.addText([
    { text: "UEFI image", options: { bullet: true } },
    { text: "FPGA bitfile and firmware", options: { bullet: true } },
    { text: "Device drivers", options: { bullet: true } },
    { text: "CLI utility", options: { bullet: true } },
    { text: "Monitoring plugins", options: { bullet: true } },
    { text: "Application libraries (pip packages)", options: { bullet: true } },
    { text: "Docker containers", options: { bullet: true } },
    { text: "Demo applications (GitHub)", options: { bullet: true } },
    { text: "Documentation", options: { bullet: true } }
  ], { x: 0.5, y: 1.5, w: 8, h: 4.5, fontSize: 18, color: "e2e8f0", fontFace: "Inter", lineSpacing: 32 });

  // Save the Presentation
  pres.writeFile({ fileName: "HQ1_Platform_Presentation.pptx" });
}
