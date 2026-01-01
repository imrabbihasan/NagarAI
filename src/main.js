import './style.css'

// Theme Toggle
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
const iconSun = document.querySelector('.icon-sun');
const iconMoon = document.querySelector('.icon-moon');
const langToast = document.getElementById('lang-toast');

// Check local storage
const savedTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', savedTheme);
updateThemeIcons(savedTheme);

themeToggleBtn.addEventListener('click', () => {
  const currentTheme = htmlElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  htmlElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcons(newTheme);
});

function updateThemeIcons(theme) {
  if (theme === 'dark') {
    iconSun.classList.add('hidden');
    iconMoon.classList.remove('hidden');
  } else {
    iconSun.classList.remove('hidden');
    iconMoon.classList.add('hidden');
  }
}

// Language Toggle
const langToggleBtn = document.getElementById('lang-toggle');
const langEnElements = document.querySelectorAll('.lang-en');
const langBnElements = document.querySelectorAll('.lang-bn');
const body = document.body;

let currentLang = 'en'; // Default

langToggleBtn.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'bn' : 'en';
  
  if (currentLang === 'bn') {
    body.classList.add('lang-bn-active');
    langEnElements.forEach(el => el.classList.add('hidden'));
    langBnElements.forEach(el => el.classList.remove('hidden'));
    showLangToast('বাংলা চালু হলো');
  } else {
    body.classList.remove('lang-bn-active');
    langEnElements.forEach(el => el.classList.remove('hidden'));
    langBnElements.forEach(el => el.classList.add('hidden'));
    showLangToast('English enabled');
  }
  renderTickerItem(tickerIndex);
});

function showLangToast(message) {
  if (!langToast) return;
  langToast.textContent = message;
  langToast.classList.remove('hidden');
  langToast.classList.add('show');
  setTimeout(() => {
    langToast.classList.remove('show');
    setTimeout(() => langToast.classList.add('hidden'), 300);
  }, 1800);
}

// Report modal wizard
const reportCTA = document.getElementById('report-cta');
const reportModal = document.getElementById('report-modal');
const modalClose = document.getElementById('modal-close');
const nextStepBtn = document.getElementById('next-step');
const prevStepBtn = document.getElementById('prev-step');
const stepIndicator = document.getElementById('step-indicator');
const categoryPills = document.querySelectorAll('#category-pills .pill');
const locationConfirm = document.getElementById('location-confirm');

let activeStep = 1;
let selectedCategory = '';

const steps = Array.from(document.querySelectorAll('.modal-step'));

function openModal() {
  reportModal.classList.remove('hidden');
  reportModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  activeStep = 1;
  selectedCategory = '';
  locationConfirm.checked = false;
  steps.forEach(step => step.classList.toggle('hidden', step.dataset.step !== '1'));
  updateStepIndicator();
  updateButtons();
  categoryPills.forEach(pill => pill.classList.remove('pill-selected'));
}

function closeModal() {
  reportModal.classList.add('hidden');
  reportModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

function updateStepIndicator() {
  if (stepIndicator) {
    stepIndicator.textContent = `${activeStep} / 3`;
  }
}

function updateButtons() {
  prevStepBtn.disabled = activeStep === 1;
  if (activeStep === 3) {
    nextStepBtn.textContent = currentLang === 'bn' ? 'সাবমিট' : 'Submit';
  } else {
    nextStepBtn.textContent = currentLang === 'bn' ? 'পরবর্তী' : 'Next';
  }
}

function goToStep(stepNumber) {
  steps.forEach(step => step.classList.toggle('hidden', Number(step.dataset.step) !== stepNumber));
  activeStep = stepNumber;
  updateStepIndicator();
  updateButtons();
}

reportCTA?.addEventListener('click', openModal);
modalClose?.addEventListener('click', closeModal);
reportModal?.addEventListener('click', (e) => {
  if (e.target === reportModal) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !reportModal?.classList.contains('hidden')) {
    closeModal();
  }
});

categoryPills.forEach(pill => {
  pill.addEventListener('click', () => {
    categoryPills.forEach(p => p.classList.remove('pill-selected'));
    pill.classList.add('pill-selected');
    selectedCategory = pill.dataset.value;
  });
});

nextStepBtn?.addEventListener('click', () => {
  if (activeStep === 1) {
    goToStep(2);
    return;
  }
  if (activeStep === 2) {
    if (!selectedCategory) return;
    goToStep(3);
    return;
  }
  if (activeStep === 3) {
    if (!locationConfirm.checked) return;
    closeModal();
    showLangToast(currentLang === 'bn' ? 'রিপোর্ট জমা হয়েছে (ডেমো)' : 'Report submitted (demo)');
  }
});

prevStepBtn?.addEventListener('click', () => {
  if (activeStep > 1) {
    goToStep(activeStep - 1);
  }
});

// Dynamic stats ticker
const tickerTrack = document.getElementById('ticker-track');
const statItems = [
  { textEn: '124 potholes fixed today', textBn: 'আজ ১২৪টি গর্ত মেরামত' },
  { textEn: '89 drainage issues resolved', textBn: '৮৯টি ড্রেনেজ সমস্যা সমাধান' },
  { textEn: 'Active in Ward 4', textBn: 'ওয়ার্ড ৪-এ সক্রিয়' },
  { textEn: 'Avg. 42 mins to assignment', textBn: 'গড়ে ৪২ মিনিটে অ্যাসাইন' },
  { textEn: 'Citizen approval required for closure', textBn: 'বন্ধ করতে নাগরিক অনুমোদন বাধ্যতামূলক' }
];
let tickerIndex = 0;

function renderTickerItem(index) {
  if (!tickerTrack) return;
  tickerTrack.innerHTML = '';
  const item = document.createElement('div');
  item.className = 'ticker-item';
  const dot = document.createElement('span');
  dot.className = 'live-dot';
  const text = document.createElement('span');
  text.textContent = currentLang === 'bn' ? statItems[index].textBn : statItems[index].textEn;
  item.appendChild(dot);
  item.appendChild(text);
  tickerTrack.appendChild(item);
}

function rotateTicker() {
  tickerIndex = (tickerIndex + 1) % statItems.length;
  renderTickerItem(tickerIndex);
}

renderTickerItem(tickerIndex);
if (tickerTrack) {
  setInterval(rotateTicker, 3500);
}

// Scroll animations for cards
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.step-card, .feature-card, .context-card').forEach(el => observer.observe(el));
