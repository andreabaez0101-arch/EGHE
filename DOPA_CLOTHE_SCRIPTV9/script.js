/* ========================================
   DOPA CLOTHE SCRIPT V9
   JavaScript Controller
   ======================================== */

// Categories Data
const categoriesData = {
  0: [ // Torso
    { name: "CHAQUETA", design: { value: 1914, total: 1523 }, texture: { value: 0, total: 4 } },
    { name: "CAMISA", design: { value: 508, total: 1089 }, texture: { value: 0, total: 2 } },
    { name: "CHALECO", design: { value: 329, total: 337 }, texture: { value: 2, total: 10 } }
  ],
  1: [ // Accesorios
    { name: "COLLARES", design: { value: 439, total: 457 }, texture: { value: 0, total: 1 } },
    { name: "RELOJES", design: { value: 12, total: 45 }, texture: { value: 0, total: 3 } },
    { name: "GAFAS", design: { value: 8, total: 32 }, texture: { value: 1, total: 5 } },
    { name: "SOMBREROS", design: { value: 0, total: 128 }, texture: { value: 0, total: 8 } },
    { name: "MÁSCARAS", design: { value: 15, total: 89 }, texture: { value: 0, total: 2 } }
  ],
  2: [ // Manos
    { name: "BRAZOS/GUANTES", design: { value: 180, total: 295 }, texture: { value: 0, total: 3 } },
    { name: "CALCOMANÍAS", design: { value: 0, total: 351 }, texture: { value: 0, total: 1 } }
  ],
  3: [ // Piernas
    { name: "PANTALONES", design: { value: 320, total: 322 }, texture: { value: 0, total: 1 } },
    { name: "ZAPATOS", design: { value: 317, total: 341 }, texture: { value: 4, total: 5 } },
    { name: "MOCHILAS", design: { value: 234, total: 261 }, texture: { value: 0, total: 1 } }
  ]
};

// State
let activeSection = 0;

// DOM Elements
const panelContent = document.getElementById('panelContent');
const hexButtons = document.querySelectorAll('.hex-button[data-section]');
const saveBtn = document.querySelector('[data-action="save"]');
const closeBtn = document.querySelector('[data-action="close"]');
const saveModal = document.getElementById('saveModal');
const cancelModal = document.getElementById('cancelModal');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderCategories(0);
  updateClock();
  setInterval(updateClock, 1000);
  setupEventListeners();
});

// Render Categories
function renderCategories(section) {
  const categories = categoriesData[section];
  panelContent.innerHTML = '';
  
  categories.forEach((category, index) => {
    const categoryEl = document.createElement('div');
    categoryEl.className = 'category-item';
    categoryEl.style.animationDelay = `${(index + 1) * 50}ms`;
    
    categoryEl.innerHTML = `
      <div class="category-header">
        <div class="category-dot"></div>
        <span class="category-name">${category.name}</span>
      </div>
      <div class="controls-row">
        <div class="control-group">
          <div class="control-label">
            <span>DISEÑO</span>
            <span class="control-total">TOTAL: ${category.design.total}</span>
          </div>
          <div class="control-input">
            <button class="control-btn" onclick="updateValue(this, -1)">◀</button>
            <div class="control-value" data-type="design" data-index="${index}">${category.design.value}</div>
            <button class="control-btn" onclick="updateValue(this, 1)">▶</button>
          </div>
        </div>
        <div class="control-group">
          <div class="control-label">
            <span>TEXTURA</span>
            <span class="control-total">TOTAL: ${category.texture.total}</span>
          </div>
          <div class="control-input">
            <button class="control-btn" onclick="updateValue(this, -1)">◀</button>
            <div class="control-value" data-type="texture" data-index="${index}">${category.texture.value}</div>
            <button class="control-btn" onclick="updateValue(this, 1)">▶</button>
          </div>
        </div>
      </div>
    `;
    
    panelContent.appendChild(categoryEl);
  });
}

// Update Value
function updateValue(btn, delta) {
  const input = btn.parentElement.querySelector('.control-value');
  const currentValue = parseInt(input.textContent);
  const type = input.dataset.type;
  const index = parseInt(input.dataset.index);
  const category = categoriesData[activeSection][index];
  const max = type === 'design' ? category.design.total : category.texture.total;
  
  let newValue = currentValue + delta;
  if (newValue < 0) newValue = max;
  if (newValue > max) newValue = 0;
  
  input.textContent = newValue;
  
  // Update data
  if (type === 'design') {
    category.design.value = newValue;
  } else {
    category.texture.value = newValue;
  }
}

// Setup Event Listeners
function setupEventListeners() {
  // Section buttons
  hexButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const section = parseInt(btn.dataset.section);
      setActiveSection(section);
    });
  });
  
  // Save button
  saveBtn.addEventListener('click', () => openModal('saveModal'));
  
  // Close button
  closeBtn.addEventListener('click', () => openModal('cancelModal'));
  
  // Modal overlay click to close
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay.id);
      }
    });
  });
  
  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (saveModal.classList.contains('active')) {
        closeModal('saveModal');
      } else if (cancelModal.classList.contains('active')) {
        closeModal('cancelModal');
      } else {
        openModal('cancelModal');
      }
    }
    if (e.key === 'Enter') {
      openModal('saveModal');
    }
  });
}

// Set Active Section
function setActiveSection(section) {
  activeSection = section;
  
  // Update hex buttons
  hexButtons.forEach(btn => {
    btn.classList.remove('active');
    if (parseInt(btn.dataset.section) === section) {
      btn.classList.add('active');
    }
  });
  
  // Render new categories with animation
  renderCategories(section);
}

// Modal Functions
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.add('active');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.remove('active');
}

function confirmSave() {
  // Here you would send data to FiveM
  console.log('Saving outfit...', categoriesData);
  closeModal('saveModal');
  
  // Example: Send to FiveM
  // fetch(`https://${GetParentResourceName()}/saveOutfit`, {
  //   method: 'POST',
  //   body: JSON.stringify(categoriesData)
  // });
}

function confirmCancel() {
  // Here you would close the NUI
  console.log('Closing store...');
  closeModal('cancelModal');
  
  // Example: Close NUI in FiveM
  // fetch(`https://${GetParentResourceName()}/closeUI`, {
  //   method: 'POST',
  //   body: JSON.stringify({})
  // });
}

// Update Clock
function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('clock').textContent = `${hours}:${minutes}`;
}

// FiveM Integration
window.addEventListener('message', (event) => {
  const data = event.data;
  
  if (data.type === 'open') {
    document.getElementById('clothingStore').style.display = 'block';
  }
  
  if (data.type === 'close') {
    document.getElementById('clothingStore').style.display = 'none';
  }
  
  if (data.type === 'updateMoney') {
    document.querySelector('.money-box span:last-child').textContent = data.money;
  }
});
