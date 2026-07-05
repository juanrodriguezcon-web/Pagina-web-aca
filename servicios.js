// CyberGlow Lab - Services Interactivity (Diagnostic Scan & Tone Simulator)

document.addEventListener('DOMContentLoaded', () => {
  setupDiagnosticScanner();
  setupToneSimulator();
});

// 1. Diagnóstico Facial Digital 3D Simulator
function setupDiagnosticScanner() {
  const startBtn = document.getElementById('startScanBtn');
  const resetBtn = document.getElementById('resetScanBtn');
  const scanLine = document.getElementById('scanLine');
  const scanResults = document.getElementById('scanResults');
  const scanModel = document.getElementById('scanModel');
  const statusLabel = document.getElementById('hudScanStatus');
  const percentageLabel = document.getElementById('hudPercentage');
  
  // Results Bars
  const fillHydration = document.getElementById('fillHydration');
  const fillMelanin = document.getElementById('fillMelanin');
  const fillElasticity = document.getElementById('fillElasticity');
  const fillScore = document.getElementById('fillScore');

  if (!startBtn) return;

  startBtn.addEventListener('click', () => {
    // Disable button during scanning
    startBtn.disabled = true;
    startBtn.textContent = 'Analizando...';
    
    // UI Scanning State
    scanLine.style.display = 'block';
    statusLabel.textContent = 'ESCANEO';
    statusLabel.style.color = 'var(--accent-pink)';
    scanModel.style.filter = 'contrast(1.2) brightness(0.9) saturate(1.3) hue-rotate(10deg)';

    let progress = 0;
    const intervalTime = 30; // ms
    const totalDuration = 2500; // 2.5s
    const steps = totalDuration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      progress += increment;
      if (progress >= 100) {
        progress = 100;
        clearInterval(timer);
        
        // Success State
        scanLine.style.display = 'none';
        statusLabel.textContent = 'COMPLETO';
        statusLabel.style.color = 'var(--accent-cyan)';
        scanModel.style.filter = 'none';
        
        // Show Results Panel
        scanResults.classList.add('active');
        
        // Animate metrics progress bars
        setTimeout(() => {
          fillHydration.style.width = '84%';
          fillMelanin.style.width = '42%';
          fillElasticity.style.width = '79%';
          fillScore.style.width = '88%';
        }, 300);

        startBtn.textContent = 'Escaneo Completo';
      }
      percentageLabel.textContent = Math.floor(progress) + '%';
    }, intervalTime);
  });

  resetBtn.addEventListener('click', () => {
    // Hide results panel
    scanResults.classList.remove('active');
    
    // Reset metrics progress bars
    fillHydration.style.width = '0%';
    fillMelanin.style.width = '0%';
    fillElasticity.style.width = '0%';
    fillScore.style.width = '0%';
    
    // Reset labels
    statusLabel.textContent = 'ESPERANDO';
    statusLabel.style.color = 'var(--accent-cyan)';
    percentageLabel.textContent = '0%';
    
    // Enable Scan Button
    startBtn.disabled = false;
    startBtn.textContent = 'Iniciar Análisis Facial';
  });
}

// 2. Simulador de Tonos con Realidad Aumentada
function setupToneSimulator() {
  const toneTint = document.getElementById('toneTint');
  const coverageSlider = document.getElementById('coverageSlider');
  const sliderValueLabel = document.getElementById('sliderValue');
  const selectedToneLabel = document.getElementById('selectedToneLabel');
  const baseSwatches = document.querySelectorAll('#baseSwatches .swatch');
  const lipSwatches = document.querySelectorAll('#lipSwatches .swatch');

  if (!toneTint || !coverageSlider) return;

  let activeColor = 'rgba(243, 209, 181, 0.45)'; // Default: Nude Claro base
  let currentOpacityMultiplier = 0.5; // Starts at 50% slider value

  function updateSimulatorEffect() {
    // Modify tint background color and opacity
    toneTint.style.backgroundColor = activeColor;
    toneTint.style.opacity = currentOpacityMultiplier;
  }

  // Handle Base Swatch Selection
  baseSwatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      // Remove active from all base swatches and lip swatches
      baseSwatches.forEach(s => s.classList.remove('active'));
      lipSwatches.forEach(s => s.classList.remove('active')); // Reset lips to focus on base

      swatch.classList.add('active');
      activeColor = swatch.getAttribute('data-color');
      const shadeName = swatch.getAttribute('data-name');

      selectedToneLabel.textContent = `Seleccionado: ${shadeName}`;
      updateSimulatorEffect();
    });
  });

  // Handle Lip Swatch Selection
  lipSwatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      // Remove active from all base swatches and lip swatches
      baseSwatches.forEach(s => s.classList.remove('active'));
      lipSwatches.forEach(s => s.classList.remove('active'));

      swatch.classList.add('active');
      activeColor = swatch.getAttribute('data-color');
      const shadeName = swatch.getAttribute('data-name');

      selectedToneLabel.textContent = `Seleccionado: ${shadeName}`;
      updateSimulatorEffect();
    });
  });

  // Handle Coverage Slider Adjustment
  coverageSlider.addEventListener('input', (e) => {
    const val = e.target.value;
    sliderValueLabel.textContent = `${val}%`;
    currentOpacityMultiplier = val / 100;
    updateSimulatorEffect();
  });

  // Set default initial visual state
  updateSimulatorEffect();
}
