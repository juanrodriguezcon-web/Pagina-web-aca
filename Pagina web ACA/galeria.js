// CyberGlow Lab - Devices Gallery Interactivity

document.addEventListener('DOMContentLoaded', () => {
  setupTechSpecsToggle();
});

// Manage accordion style panel reveals for device specs
function setupTechSpecsToggle() {
  const triggers = document.querySelectorAll('.tech-specs-trigger');

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('data-target');
      const panel = document.getElementById(targetId);

      if (panel) {
        // Toggle the display class
        const isActive = panel.classList.contains('active');
        
        if (isActive) {
          panel.classList.remove('active');
          trigger.classList.remove('active');
        } else {
          panel.classList.add('active');
          trigger.classList.add('active');
        }
      }
    });
  });
}
