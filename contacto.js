// CyberGlow Lab - Contact Form Validation & ID Card Generation

document.addEventListener('DOMContentLoaded', () => {
  setupContactForm();
});

function setupContactForm() {
  const form = document.getElementById('beautyForm');
  const formCard = document.getElementById('formCard');
  const idContainer = document.getElementById('idCardContainer');
  const registerAnotherBtn = document.getElementById('registerAnotherBtn');
  
  // Inputs
  const inputName = document.getElementById('inputName');
  const inputEmail = document.getElementById('inputEmail');
  const selectSkin = document.getElementById('selectSkin');

  // ID Card Fields
  const idName = document.getElementById('idCardName');
  const idEmail = document.getElementById('idCardEmail');
  const idSkin = document.getElementById('idCardSkin');
  const idFormula = document.getElementById('idCardFormula');
  const idRegNum = document.getElementById('idCardRegNum');
  const idDate = document.getElementById('idCardDate');
  const idBarcodeText = document.getElementById('idCardBarcodeText');
  const idAvatar = document.getElementById('idCardAvatar');

  if (!form) return;

  // Form Submit Handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Reset errors
    resetFormErrors();

    // Validate inputs
    const isNameValid = validateField(inputName, 'groupName');
    const isEmailValid = validateEmailField(inputEmail, 'groupEmail');
    const isSkinValid = validateField(selectSkin, 'groupSkin');

    if (isNameValid && isEmailValid && isSkinValid) {
      // Simulate registration & generation
      const submitBtn = document.getElementById('submitBtn');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Procesando datos en la nube...';

      setTimeout(() => {
        // Generate values
        const nameVal = inputName.value.trim();
        const emailVal = inputEmail.value.trim();
        const skinVal = selectSkin.value;

        // Avatar: first letters of Name
        const initials = nameVal.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        idAvatar.textContent = initials || 'CG';

        // Custom Formula depending on Skin Type
        let formula = 'CG-100 Standard';
        if (skinVal === 'Seca') formula = 'H-104 HydraBoost Vegano';
        else if (skinVal === 'Mixta') formula = 'M-308 DualGlow Bio';
        else if (skinVal === 'Grasa') formula = 'O-502 MatteComplex Ultra';
        else if (skinVal === 'Sensible') formula = 'S-205 CalmShield Suave';

        // Date
        const today = new Date();
        const dd = String(today.getDate()).padStart(2, '0');
        const mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
        const yyyy = today.getFullYear();
        const formattedDate = `${dd}.${mm}.${yyyy}`;

        // Registration ID
        const randomReg = Math.floor(10000 + Math.random() * 90000);
        
        // Fill ID Card details
        idName.textContent = nameVal;
        idEmail.textContent = emailVal;
        idSkin.textContent = skinVal;
        idFormula.textContent = formula;
        idRegNum.textContent = `#CG-${randomReg}`;
        idDate.textContent = formattedDate;
        idBarcodeText.textContent = `CYBERGLOW-${randomReg}-${yyyy}`;

        // Switch screens with animation
        formCard.style.display = 'none';
        idContainer.style.display = 'block';

        // Restore submit button state
        submitBtn.disabled = false;
        submitBtn.textContent = 'Generar mi Beauty ID';
      }, 1500);
    }
  });

  // Reset/Register Another Handler
  registerAnotherBtn.addEventListener('click', () => {
    // Reset Form fields
    form.reset();
    resetFormErrors();
    
    // Switch screens
    idContainer.style.display = 'none';
    formCard.style.display = 'block';
  });
}

function validateField(element, parentId) {
  const parent = document.getElementById(parentId);
  if (!element.value || element.value === '') {
    parent.classList.add('has-error');
    return false;
  }
  parent.classList.remove('has-error');
  return true;
}

function validateEmailField(element, parentId) {
  const parent = document.getElementById(parentId);
  const emailVal = element.value.trim();
  
  if (!emailVal) {
    parent.classList.add('has-error');
    return false;
  }

  // Regex for email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailRegex.test(emailVal) ? emailVal : '')) {
    // Wait, let's test correctly
    if (!emailRegex.test(emailVal)) {
      parent.classList.add('has-error');
      return false;
    }
  }

  parent.classList.remove('has-error');
  return true;
}

function resetFormErrors() {
  const groups = document.querySelectorAll('.form-group');
  groups.forEach(g => g.classList.remove('has-error'));
}
