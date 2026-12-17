function setPersonName(name) {
  const personName = document.getElementById('personName');

  if (personName) {
    personName.textContent = name;
  }
}

function setSkillsList(skills) {
  const skillsList = document.getElementById('skillsList');

  if (skillsList) {
    const skillItems = skills.map(({ name, level }) => {
      const item = document.createElement('li');
      const label = document.createElement('span');
      const meter = document.createElement('span');
      const meterFill = document.createElement('span');

      item.className = 'skill';
      label.textContent = name;
      meter.className = 'skill__track';
      meter.setAttribute('role', 'meter');
      meter.setAttribute('aria-label', name);
      meter.setAttribute('aria-valuemin', '0');
      meter.setAttribute('aria-valuemax', '100');
      meter.setAttribute('aria-valuenow', String(level));
      meterFill.style.setProperty('--skill-level', `${level}%`);
      meter.append(meterFill);
      item.append(label, meter);

      return item;
    });

    skillsList.replaceChildren(...skillItems);
  }
}

function validateResumeData(data) {
  if (
    !data ||
    !data.personal ||
    typeof data.personal.firstName !== 'string' ||
    typeof data.personal.lastName !== 'string' ||
    !Array.isArray(data.skills) ||
    data.skills.some(({ name, level }) =>
      typeof name !== 'string' ||
      typeof level !== 'number' ||
      level < 0 ||
      level > 100
    )
  ) {
    throw new Error('Invalid resume data format.');
  }
}

async function loadResumeData() {
  const response = await fetch('data.json');

  if (!response.ok) {
    throw new Error(`Failed to load data.json: ${response.status}`);
  }

  const data = await response.json();
  validateResumeData(data);
  setPersonName(`${data.personal.firstName} ${data.personal.lastName}`);
  setSkillsList(data.skills);
}

function showDataError(error) {
  const errorMessage = document.getElementById('data-error');

  if (errorMessage) {
    errorMessage.textContent = 'Не вдалося завантажити дані резюме.';
    errorMessage.hidden = false;
  }

  console.error('Failed to load resume data:', error);
}

function toggleSection() {
  const sectionToggles = document.querySelectorAll('[data-toggle-section]');

  sectionToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const content = document.getElementById(toggle.getAttribute('aria-controls'));

      if (!content) {
        return;
      }

      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      content.classList.toggle('is-hidden', isExpanded);
      toggle.classList.toggle('is-rotated', isExpanded);
      toggle.setAttribute('aria-expanded', String(!isExpanded));

      const sectionTitle = toggle.closest('section')?.querySelector('.section-title > span:last-of-type');

      if (sectionTitle) {
        toggle.setAttribute('aria-label', `${isExpanded ? 'Expand' : 'Collapse'} ${sectionTitle.textContent.toLowerCase()}`);
      }
    });
  });
}

function setYear() {
  const year = document.getElementById('current-year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }
}

function printResume() {
  const printButton = document.querySelector('[data-action="print-resume"]');
  
  if (printButton) {
    printButton.addEventListener('click', () => window.print());
  }
}
  
document.addEventListener('DOMContentLoaded', () => {
  setYear();
  toggleSection();
  printResume();
  loadResumeData().catch(showDataError);
});