(function initializePortfolio() {
  'use strict';
  const get = id => document.getElementById(id);
  const filterButtons = Array.from(get('filters').querySelectorAll('button'));
  const projects = Array.from(document.querySelectorAll('.project'));

  function filterProjects(category) {
    let count = 0;
    for (const project of projects) {
      project.hidden = category !== 'tots' && !project.dataset.category.split(' ').includes(category);
      if (!project.hidden) count++;
    }
    filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    get('empty').hidden = count > 0;
    get('results').textContent = count === 1 ? '1 projecte visible.' : count + ' projectes visibles.';
  }
  filterButtons.forEach(button => button.addEventListener('click', () => filterProjects(button.dataset.filter)));
  get('reset').addEventListener('click', () => {
    filterProjects('tots');
    filterButtons[0].focus();
  });
  get('filters').hidden = false;

  const entries = Array.from(get('skills').children).map(item => ({
    name: item.querySelector('dt span').textContent,
    level: item.querySelector('small').textContent,
    detail: item.querySelector('dd').textContent,
    icon: item.querySelector('svg')
  }));
  const keys = [];
  let selected = 0;
  let hovered = null;
  let focused = null;

  function showSkill() {
    const index = hovered ?? focused ?? selected;
    const entry = entries[index];
    get('level').textContent = entry.level;
    get('tech').textContent = entry.name;
    get('detail').textContent = entry.detail;
    keys.forEach((key, position) => {
      key.classList.toggle('active', position === index);
      key.setAttribute('aria-pressed', String(position === selected));
    });
  }
  entries.forEach((entry, index) => {
    const key = document.createElement('button');
    key.type = 'button';
    key.className = 'key';
    key.setAttribute('aria-label', entry.name + ', ' + entry.level);
    key.setAttribute('aria-controls', 'inspector');
    key.append(entry.icon.cloneNode(true), entry.name);
    key.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      hovered = index;
      showSkill();
    });
    key.addEventListener('pointerleave', () => { hovered = null; showSkill(); });
    key.addEventListener('focus', () => { hovered = null; focused = index; showSkill(); });
    key.addEventListener('blur', () => { focused = null; showSkill(); });
    key.addEventListener('click', () => { hovered = null; focused = null; selected = index; showSkill(); });
    get(index < 8 ? 'keys' : 'extra').append(key);
    keys.push(key);
  });
  get('more').addEventListener('toggle', () => {
    if (!get('more').open && selected >= 8) { selected = 0; hovered = null; focused = null; showSkill(); }
  });
  showSkill();
  get('toolkit').classList.add('ready');
  ['keys', 'more', 'hint', 'inspector'].forEach(id => { get(id).hidden = false; });
  get('skills').hidden = true;

  // El currículum utilitza la formació i l’experiència editades al portafolis.
  get('cv-education').innerHTML = get('education').innerHTML;
  get('cv-experience').innerHTML = get('experience').innerHTML;
  const dialog = get('cv');
  document.querySelectorAll('[data-open-cv]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => dialog.showModal());
  });
  get('close-cv').addEventListener('click', () => dialog.close());
  get('print-cv').addEventListener('click', () => window.print());

})();